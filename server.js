/* Round Table server: hosts the website and referees every table.
   Roles live only here. Each phone receives only what its own player may know. */
"use strict";
const path = require("path");
const http = require("http");
const express = require("express");
const { Server } = require("socket.io");
const E = require("./public/game.js");

const PORT = process.env.PORT || 3000;
const MAX_TABLES = 500;
const IDLE_MS = 6 * 60 * 60 * 1000; /* tables with nobody connected are cleared after 6 hours */
const DEFAULT_CFG = { merlin: true, percival: true, morgana: true, mordred: false, oberon: false };

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/healthz", (req, res) => res.send("ok"));
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 16000 });

/* code -> { code, hostPid, G, online: Map(pid -> open connections), touched } */
const tables = new Map();

function newCode() {
  const al = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let c;
  do { c = ""; for (let i = 0; i < 4; i++) c += al[E.rint(al.length)]; } while (tables.has(c));
  return c;
}
const isOnline = (t, pid) => (t.online.get(pid) || 0) > 0;
/* If the host's phone drops out, the first connected player takes over host buttons until they return. */
function effectiveHost(t) {
  if (isOnline(t, t.hostPid)) return t.hostPid;
  const s = t.G.seats.find(x => isOnline(t, x.cid));
  return s ? s.cid : t.hostPid;
}
function viewFor(t, pid) {
  const G = t.G, me = G.seats.findIndex(s => s.cid === pid), host = effectiveHost(t);
  return {
    st: E.publicState(G),
    me,
    isHost: pid === host,
    hostSeat: G.seats.findIndex(s => s.cid === host),
    online: G.seats.map(s => isOnline(t, s.cid)),
    sec: (G.phase !== "lobby" && me >= 0) ? E.knowledge(G.roles, me) : null,
    myVote: (G.phase === "vote" && me >= 0 && me in G.votes) ? G.votes[me] : null,
    myCard: G.phase === "quest" && me >= 0 && me in G.cards
  };
}
function broadcast(t) {
  t.touched = Date.now();
  const ids = io.sockets.adapter.rooms.get(t.code);
  if (!ids) return;
  for (const id of ids) {
    const s = io.sockets.sockets.get(id);
    if (s) s.emit("state", viewFor(t, s.data.pid));
  }
}
function detach(socket) {
  const d = socket.data;
  if (!d.code) return null;
  const t = tables.get(d.code);
  socket.leave(d.code);
  if (t) {
    const n = (t.online.get(d.pid) || 1) - 1;
    if (n > 0) t.online.set(d.pid, n); else t.online.delete(d.pid);
  }
  d.code = null;
  return t || null;
}
function attach(socket, t, pid) {
  const old = detach(socket);
  if (old && old !== t) broadcast(old);
  socket.join(t.code);
  socket.data.code = t.code;
  socket.data.pid = pid;
  t.online.set(pid, (t.online.get(pid) || 0) + 1);
  broadcast(t);
}
const validPid = p => typeof p === "string" && /^[a-z0-9]{12,40}$/.test(p);
function uniqueName(G, name, except) {
  let n = name, k = 2;
  while (G.seats.some((s, i) => i !== except && s.name.toLowerCase() === n.toLowerCase())) n = name.slice(0, 13) + " " + k++;
  return n;
}

io.on("connection", socket => {
  socket.data = { code: null, pid: null };
  const fail = (msg, code) => socket.emit("problem", { msg, code: code || "" });
  const ctx = () => {
    const t = tables.get(socket.data.code);
    if (!t) return null;
    return { t, G: t.G, seat: t.G.seats.findIndex(s => s.cid === socket.data.pid), isHost: socket.data.pid === effectiveHost(t) };
  };

  socket.on("create", (d = {}) => {
    if (!validPid(d.pid)) return fail("Reload the page and try again.");
    if (tables.size >= MAX_TABLES) return fail("The server is busy right now. Try again in a few minutes.");
    const code = newCode();
    const G = E.newGame(code, { ...DEFAULT_CFG });
    G.seats = [{ cid: d.pid, name: E.cleanName(d.name) }];
    const t = { code, hostPid: d.pid, G, online: new Map(), touched: Date.now() };
    tables.set(code, t);
    attach(socket, t, d.pid);
  });

  socket.on("join", (d = {}) => {
    if (!validPid(d.pid)) return fail("Reload the page and try again.");
    const code = String(d.code || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
    const t = tables.get(code);
    if (!t) return fail(`There is no open table ${code || "with that code"}. Check the four letters with the host.`, "no_table");
    const G = t.G, name = E.cleanName(d.name);
    let i = G.seats.findIndex(s => s.cid === d.pid);
    if (i < 0 && G.phase !== "lobby") {
      /* Someone who closed their browser comes back on a new connection: return their seat by name. */
      i = G.seats.findIndex(s => !isOnline(t, s.cid) && s.name.toLowerCase() === name.toLowerCase());
      if (i >= 0) { if (t.hostPid === G.seats[i].cid) t.hostPid = d.pid; G.seats[i].cid = d.pid; }
    }
    if (G.phase === "lobby") {
      if (i < 0) {
        if (G.seats.length >= 10) return fail("This table is full. Avalon allows at most 10 players.");
        G.seats.push({ cid: d.pid, name: uniqueName(G, name, -1) });
      } else {
        G.seats[i].name = uniqueName(G, name, i);
      }
    }
    attach(socket, t, d.pid); /* a newcomer during a game watches as a spectator */
  });

  socket.on("cfg", (d = {}) => {
    const c = ctx();
    if (!c || !c.isHost || c.G.phase !== "lobby" || !E.CFG_KEYS.includes(d.k)) return;
    c.G.cfg[d.k] = !c.G.cfg[d.k];
    if (!c.G.cfg.merlin) c.G.cfg.percival = false;
    broadcast(c.t);
  });

  socket.on("start", () => {
    const c = ctx();
    if (!c || !c.isHost || c.G.phase !== "lobby") return;
    const err = E.startGame(c.G);
    if (err) return fail(err);
    broadcast(c.t);
  });

  socket.on("act", (a = {}) => {
    const c = ctx();
    if (!c || c.seat < 0 || !["propose", "vote", "card", "kill"].includes(a.k)) return;
    if (E.apply(c.G, c.seat, { k: a.k, t: a.t, v: a.v, f: a.f })) broadcast(c.t);
  });

  socket.on("kick", (d = {}) => {
    const c = ctx();
    if (!c || !c.isHost || c.G.phase !== "lobby") return;
    const i = d.i;
    if (!Number.isInteger(i) || i < 0 || i >= c.G.seats.length || c.G.seats[i].cid === socket.data.pid) return;
    const pid = c.G.seats[i].cid;
    c.G.seats.splice(i, 1);
    if (c.t.hostPid === pid) c.t.hostPid = socket.data.pid;
    for (const id of [...(io.sockets.adapter.rooms.get(c.t.code) || [])]) {
      const s = io.sockets.sockets.get(id);
      if (s && s.data.pid === pid) { detach(s); s.emit("left", { msg: "The host removed you from the table." }); }
    }
    broadcast(c.t);
  });

  socket.on("again", () => {
    const c = ctx();
    if (!c || !c.isHost || c.G.phase !== "over") return;
    Object.assign(c.G, { phase: "lobby", roles: [], gid: "", team: [], votes: {}, cards: {}, ph: c.G.ph + 1 });
    broadcast(c.t);
  });

  socket.on("leave", () => {
    const c = ctx();
    detach(socket);
    if (!c) return;
    if (c.G.phase === "lobby" && c.seat >= 0) {
      c.G.seats.splice(c.seat, 1);
      if (c.t.hostPid === socket.data.pid && c.G.seats.length) c.t.hostPid = c.G.seats[0].cid;
    }
    if (!c.G.seats.length) tables.delete(c.t.code); else broadcast(c.t);
  });

  socket.on("disconnect", () => {
    const t = detach(socket);
    if (t) broadcast(t);
  });
});

setInterval(() => {
  const now = Date.now();
  for (const [code, t] of tables) if (t.online.size === 0 && now - t.touched > IDLE_MS) tables.delete(code);
}, 10 * 60 * 1000).unref();

server.listen(PORT, () => console.log(`Round Table is running at http://localhost:${PORT}`));
