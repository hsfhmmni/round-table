/* Round Table game engine: the rules of Avalon for 5 to 10 players.
   The same file runs on the server (the referee) and in the browser (one-device mode). */
(function (root) {
  "use strict";

  const GOODN = { 5: 3, 6: 4, 7: 4, 8: 5, 9: 6, 10: 6 };
  const SIZES = {
    5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4],
    8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 4, 5, 5]
  };
  const ROLE = {
    M: { name: "Merlin", short: "Merlin", side: "good", blurb: "You know who is evil. Steer the table without making it obvious: if good wins three quests, the Assassin gets one guess at you." },
    P: { name: "Percival", short: "Percival", side: "good", blurb: "You see Merlin, but Morgana looks the same to you. Work out which is real and protect them." },
    L: { name: "Loyal Servant of Arthur", short: "Loyal Servant", side: "good", blurb: "You know only your own loyalty. Read the votes, read the quests, and back the right teams." },
    A: { name: "Assassin", short: "Assassin", side: "evil", blurb: "Sabotage quests. If good still wins three, you name one player as Merlin. Guess right and evil wins." },
    G: { name: "Morgana", short: "Morgana", side: "evil", blurb: "Percival sees you as a possible Merlin. Use that confusion." },
    D: { name: "Mordred", short: "Mordred", side: "evil", blurb: "Merlin cannot see you, so you can play the trustworthy one." },
    O: { name: "Oberon", short: "Oberon", side: "evil", blurb: "You are evil, but you do not know the other evil players and they do not know you." },
    E: { name: "Minion of Mordred", short: "Minion", side: "evil", blurb: "You know your fellow evil players. Fail quests without getting caught." }
  };
  const CFG_KEYS = ["merlin", "percival", "morgana", "mordred", "oberon", "lady", "voteReveal", "cardReveal"];
  const LADY_MIN = 7; /* the Lady of the Lake is only played with 7 or more */
  const ART_COUNT = { L: 6, E: 4 }; /* a different portrait for every Loyal Servant and Minion, even at the largest table */

  const isEvil = r => !!ROLE[r] && ROLE[r].side === "evil";
  const needFails = (n, q) => (q === 3 && n >= 7) ? 2 : 1;
  const range = n => Array.from({ length: n }, (_, i) => i);
  const idxs = m => range(10).filter(i => (m >> i) & 1);
  const cleanName = s => (String(s || "").replace(/[^\p{L}\p{N} ._'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 16)) || "Player";

  function rint(k) { const a = new Uint32Array(1); root.crypto.getRandomValues(a); return a[0] % k; }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rint(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function rid(n) { const al = "abcdefghijkmnpqrstuvwxyz23456789"; let s = ""; for (let i = 0; i < n; i++) s += al[rint(al.length)]; return s; }

  /* Which roles get dealt for n players with these toggles. */
  function roleSet(n, cfg) {
    const good = GOODN[n];
    if (!good) return { err: "A table needs 5 to 10 players." };
    const evil = n - good, gs = [], es = [];
    if (cfg.merlin) { gs.push("M"); es.push("A"); if (cfg.percival) gs.push("P"); }
    if (cfg.morgana) es.push("G");
    if (cfg.mordred) es.push("D");
    if (cfg.oberon) es.push("O");
    if (es.length > evil) return { err: `${n} players have only ${evil} evil seats, but ${es.length} evil roles are switched on. Switch one off.` };
    while (gs.length < good) gs.push("L");
    while (es.length < evil) es.push("E");
    return { list: gs.concat(es), good, evil };
  }

  /* What seat i is allowed to know at the start: their role and the seats they can see. */
  function knowledge(roles, i) {
    const r = roles[i]; let s = [];
    if (r === "M") s = range(roles.length).filter(j => isEvil(roles[j]) && roles[j] !== "D");
    else if (r === "P") s = range(roles.length).filter(j => roles[j] === "M" || roles[j] === "G");
    else if (isEvil(r) && r !== "O") s = range(roles.length).filter(j => j !== i && isEvil(roles[j]) && roles[j] !== "O");
    return { r, s };
  }

  function newGame(code, cfg) {
    return { code, gid: "", phase: "lobby", ph: 1, seats: [], cfg, leader: 0, quest: 0, attempt: 0, team: [], votes: {}, cards: {}, results: [], hist: [], roles: [], winner: null, why: "", kill: null, lady: -1, ladyPast: [], ladyLog: [], ladySeen: [], art: [] };
  }

  function startGame(G) {
    const n = G.seats.length, rs = roleSet(n, G.cfg);
    if (rs.err) return rs.err;
    Object.assign(G, { gid: rid(8), roles: shuffle(rs.list.slice()), leader: rint(n), quest: 0, attempt: 0, team: [], votes: {}, cards: {}, results: [], hist: [], winner: null, why: "", kill: null, ladyPast: [], ladyLog: [], ladySeen: [], phase: "team" });
    /* Shuffled from the whole pool, so a player's portrait says nothing about who else holds that role. */
    const pool = { L: shuffle(range(ART_COUNT.L)), E: shuffle(range(ART_COUNT.E)) };
    G.art = G.roles.map(r => pool[r] ? pool[r].pop() : 0);
    G.lady = (G.cfg.lady && n >= LADY_MIN) ? (G.leader + n - 1) % n : -1; /* starts with the seat before the first leader */
    G.ph++;
    return null;
  }

  function finish(G, w, why) { G.winner = w; G.why = why; G.phase = "over"; G.ph++; }

  /* The way out when a missing player has stalled the table: no winner, and the roles are revealed as usual. */
  function endGame(G) {
    if (G.phase === "lobby" || G.phase === "over") return false;
    finish(G, null, "The host ended the game early.");
    return true;
  }

  function resolveVote(G) {
    const n = G.seats.length; let y = 0, ym = 0, tm = 0;
    for (let i = 0; i < n; i++) if (G.votes[i]) { y++; ym |= 1 << i; }
    G.team.forEach(i => tm |= 1 << i);
    const ok = y > n - y; /* a tie rejects */
    G.hist.push([G.quest, G.leader, tm, ym, ok ? 1 : 0]);
    G.votes = {};
    if (ok) { G.phase = "quest"; G.cards = {}; G.ph++; return; }
    G.attempt++;
    if (G.attempt >= 5) { finish(G, "evil", "Five team proposals in a row were rejected."); return; }
    G.leader = (G.leader + 1) % n; G.phase = "team"; G.team = []; G.ph++;
  }

  function resolveQuest(G) {
    const n = G.seats.length;
    const f = Object.values(G.cards).reduce((a, b) => a + b, 0);
    const ok = f < needFails(n, G.quest);
    G.results.push({ ok: ok ? 1 : 0, f });
    G.cards = {}; G.attempt = 0; G.leader = (G.leader + 1) % n; G.team = [];
    const s = G.results.filter(r => r.ok).length, fl = G.results.length - s;
    if (fl >= 3) { finish(G, "evil", "Three quests failed."); return; }
    if (s >= 3) {
      if (G.roles.includes("A")) { G.phase = "assassin"; G.ph++; return; }
      finish(G, "good", "Three quests succeeded."); return;
    }
    G.quest++; G.phase = (G.lady >= 0 && G.quest >= 2) ? "lady" : "team"; G.ph++; /* the Lady acts after quests 2, 3 and 4 */
  }

  /* Apply one move by a seat. Returns true if the game changed. Illegal moves are ignored. */
  function apply(G, seat, a) {
    const n = G.seats.length;
    if (!a || typeof a !== "object" || !Number.isInteger(seat) || seat < 0 || seat >= n) return false;
    if (a.k === "propose") {
      if (G.phase !== "team" || seat !== G.leader || !Array.isArray(a.t)) return false;
      const t = [...new Set(a.t)].filter(x => Number.isInteger(x) && x >= 0 && x < n);
      if (t.length !== SIZES[n][G.quest]) return false;
      G.team = t.sort((x, y) => x - y); G.votes = {}; G.phase = "vote"; G.ph++;
      return true;
    }
    if (a.k === "vote") {
      if (G.phase !== "vote") return false;
      G.votes[seat] = a.v ? 1 : 0;
      if (Object.keys(G.votes).length === n) resolveVote(G);
      return true;
    }
    if (a.k === "votes") { /* one-device mode only: the whole table's thumbs at once */
      if (G.phase !== "vote" || !Array.isArray(a.v)) return false;
      G.votes = {}; range(n).forEach(i => G.votes[i] = a.v[i] ? 1 : 0);
      resolveVote(G);
      return true;
    }
    if (a.k === "card") {
      if (G.phase !== "quest" || !G.team.includes(seat) || seat in G.cards) return false;
      G.cards[seat] = (isEvil(G.roles[seat]) && a.f) ? 1 : 0; /* loyal players can only succeed */
      if (Object.keys(G.cards).length === G.team.length) resolveQuest(G);
      return true;
    }
    if (a.k === "lady") {
      const t = a.t;
      if (G.phase !== "lady" || seat !== G.lady || !Number.isInteger(t) || t < 0 || t >= n || t === seat || G.ladyPast.includes(t)) return false;
      G.ladyPast.push(seat); G.ladyLog.push([seat, t]);
      G.ladySeen.push([seat, t, isEvil(G.roles[t]) ? 1 : 0]);
      G.lady = t; G.phase = "team"; G.ph++;
      return true;
    }
    if (a.k === "kill") {
      const t = a.t;
      if (G.phase !== "assassin" || G.roles[seat] !== "A" || !Number.isInteger(t) || t < 0 || t >= n || t === seat) return false;
      G.kill = t;
      const hit = G.roles[t] === "M", nm = G.seats[t].name;
      finish(G, hit ? "evil" : "good", hit ? `The Assassin named ${nm}, who was Merlin.` : `The Assassin named ${nm}, who was not Merlin.`);
      return true;
    }
    return false;
  }

  /* Everything the whole table may see. Roles appear only once the game is over. */
  function publicState(G) {
    return {
      code: G.code, phase: G.phase, ph: G.ph, names: G.seats.map(s => s.name), cfg: G.cfg,
      leader: G.leader, quest: G.quest, attempt: G.attempt, team: G.team,
      voted: Object.keys(G.votes).map(Number), carded: Object.keys(G.cards).length,
      results: G.results, hist: G.hist.slice(-25), winner: G.winner, why: G.why, kill: G.kill,
      lady: G.lady, ladyPast: G.ladyPast, ladyLog: G.ladyLog, /* who checked whom is public; what they saw (ladySeen) is not */
      reveal: G.phase === "over" ? G.roles.join("") : ""
    };
  }

  const E = { GOODN, SIZES, ROLE, CFG_KEYS, LADY_MIN, ART_COUNT, isEvil, needFails, range, idxs, cleanName, rint, shuffle, rid, roleSet, knowledge, newGame, startGame, endGame, apply, publicState };
  if (typeof module === "object" && module.exports) module.exports = E; else root.Avalon = E;
})(typeof globalThis !== "undefined" ? globalThis : this);
