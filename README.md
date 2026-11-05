# Round Table

Avalon for 5 to 10 players, with a dark medieval look. Everyone opens one website on their own phone, joins a table with a four-letter code, and sees only their own role. Votes and quest cards stay secret. There is also a one-phone mode for when the internet is bad.

**Play it:** https://round-table-le0j.onrender.com

<table>
  <tr>
    <td><img src="docs/screenshots/home.jpg" alt="The home screen, with a painting of King Arthur in Avalon" width="240"></td>
    <td><img src="docs/screenshots/role-good.jpg" alt="A Merlin role card, tinted blue and silver" width="240"></td>
    <td><img src="docs/screenshots/role-evil.jpg" alt="A Minion of Mordred role card, tinted crimson and black" width="240"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/vote-reveal.jpg" alt="The vote reveal, listing who approved and who rejected" width="240"></td>
    <td><img src="docs/screenshots/card-reveal.jpg" alt="The quest card reveal, with three Fail cards turned over" width="240"></td>
    <td><img src="docs/screenshots/recap.jpg" alt="The game-over recap of every quest" width="240"></td>
  </tr>
</table>

## Contents

- [Features](#features)
- [How to play](#how-to-play)
- [How to use the website](#how-to-use-the-website)
- [How it works](#how-it-works)
- [Run it on your own computer](#run-it-on-your-own-computer)
- [Put it on the internet for free (Render)](#put-it-on-the-internet-for-free-render)
- [Known limitations](#known-limitations)
- [Credits](#credits)

See [CHANGELOG.md](CHANGELOG.md) for what changed in each version.

## Features

- **Secret roles on every phone:** Merlin, Percival, Loyal Servant, Assassin, Morgana, Mordred, Oberon and Minion. The host chooses which optional roles are in play.
- **Lady of the Lake:** an optional switch for 7 or more players.
- **Games survive a server restart:** phones reconnect and the table comes back.
- **Seat protection:** a name alone can't take someone's seat.
- **One-phone mode:** pass a single phone round the table, with team votes by thumbs up or down.
- **Public-domain artwork:** Arthurian paintings and illustrations, listed in [CREDITS.md](CREDITS.md). Every Loyal Servant and Minion at a table gets a different portrait.
- **Built-in guides:** full rules and instructions on the home screen and during a game.
- **Animations:** subtle motion when things change, which switches off if a phone is set to reduce motion.
- **Vote and quest card reveals:** dramatic reveals that can each be switched on or off before the game.
- **Host controls:** set the seat order, remove players from the lobby, and end a game that has stalled.
- **Private role button:** your role only appears when you tap to reveal it.
- **Game-over recap:** every quest's team and result, and what each Lady of the Lake check really found.

## How to play

The same guide is on the website, on the home screen and during a game.

### The game

Arthur's loyal knights must complete three quests, but servants of Mordred hide among them. Good players don't know who to trust. Evil players know each other and try to get onto teams and wreck the quests. You can say anything you like and lie about anything. The one rule: never show anyone your screen.

### Who wins

- **Good wins** if three quests succeed and Merlin stays hidden (the Assassin names the wrong player).
- **Evil wins** if any one of these happens: three quests fail, five team proposals in a row are rejected, or the Assassin correctly names Merlin after three successes.

If Merlin is switched off there is no Assassin, so three successes win the game for good straight away.

### Players and teams

| Players | Good | Evil | Quest 1 | Quest 2 | Quest 3 | Quest 4 | Quest 5 |
|---|---|---|---|---|---|---|---|
| 5 | 3 | 2 | 2 | 3 | 2 | 3 | 3 |
| 6 | 4 | 2 | 2 | 3 | 4 | 3 | 4 |
| 7 | 4 | 3 | 2 | 3 | 3 | 4* | 4 |
| 8 | 5 | 3 | 3 | 4 | 4 | 5* | 5 |
| 9 | 6 | 3 | 3 | 4 | 4 | 5* | 5 |
| 10 | 6 | 4 | 3 | 4 | 4 | 5* | 5 |

\* Needs two Fail cards to fail.

### The roles

Merlin, the Assassin, Percival and Morgana are on by default. Mordred and Oberon are extras the host can add. Every other seat is a Loyal Servant or a Minion.

| Role | Side | In play | What they know and do |
|---|---|---|---|
| **Merlin** | Good | On by default | Sees who is evil, except Mordred, but not their exact roles. Must guide the table without being obvious, because the Assassin is hunting them. |
| **Percival** | Good | On by default | Sees two players: one is Merlin, the other is Morgana, without being told which. Without Morgana, sees Merlin alone. Needs Merlin in play. |
| **Loyal Servant of Arthur** | Good | Fills the good seats | Knows nothing except their own loyalty. |
| **Assassin** | Evil | Comes with Merlin | Sees fellow evil players, except Oberon. If good completes three quests, names one player as Merlin. |
| **Morgana** | Evil | On by default | Sees fellow evil players, except Oberon. Looks like Merlin to Percival. |
| **Mordred** | Evil | Optional | Sees fellow evil players, except Oberon. Hidden from Merlin. |
| **Oberon** | Evil | Optional | Sees nobody, and the other evil players can't see them. Merlin can still see them. |
| **Minion of Mordred** | Evil | Fills the evil seats | Sees fellow evil players, except Oberon. |

### Each round

1. **Propose a team.** The leader chooses players for the quest and may include themselves. Everyone can argue their case out loud first.
2. **Vote.** Everyone votes Approve or Reject, and the votes are revealed together. A majority approves the team. A tie rejects it.
3. **If rejected,** leadership passes to the next player, who proposes a new team. If five proposals are rejected on the same quest, evil wins immediately.
4. **If approved,** each team member secretly plays a quest card. Good players must play Success. Evil players may play Success or Fail. Only the number of Fail cards is revealed, never who played them.
5. **Result.** One Fail sinks the quest, unless it needs two. Leadership then passes on, and the next quest begins.

### The end of the game

After three failed quests, evil wins at once. After three successful quests, the Assassin talks it over with the other evil players and names one player as Merlin. If that player is Merlin, evil wins. If not, good wins. All roles are then revealed.

### Lady of the Lake (optional)

For 7 or more players, and off by default. The card starts with the player just before the first leader in the list. After quests 2, 3 and 4, the holder chooses a player and secretly learns if they are good or evil. The card then passes to the player they checked. Past holders can't be checked. Everyone sees who was checked, but only the holder sees the answer, and the holder can say whatever they like about it.

### Tips

- **Good:** watch who approved each team. The vote record is often the best clue you have.
- **Merlin:** nudge rather than point. Being right too often gets you assassinated.
- **Evil:** you don't have to fail every quest. An early Success can earn trust for later.

## How to use the website

There are two ways to play. Use a **hosted table** if everyone has a phone, or **one device** if only one phone is available or the internet is bad.

### Hosted table: getting started

1. **Host:** open the site, type your name and tap **Host a table**. If nobody has visited for a while, the server may take up to a minute to wake up.
2. Send friends the invite link with **Copy** or **Share**, or read out the four-letter code.
3. **Everyone else:** open the link or the site, type your name and tap **Join table**.
4. **Host:** choose the roles in play and the table options, and tap **Remove** next to anyone who shouldn't be there. You need 5 to 10 players. Use the arrows next to each name to match where people are sitting, because leadership passes down the list.
5. **Host:** tap **Deal roles and start**. If too many evil roles are on, the page tells you to switch one off.

### Table options

These are set in the lobby or on the one-device setup screen, and both are on by default.

| Option | On | Off |
|---|---|---|
| **Vote reveal** | When the last vote is in, everyone gets a full-screen reveal of who approved and who rejected. | The game moves straight on, and votes are only listed in the vote record. |
| **Quest card reveal** | After each quest, the cards turn over one at a time, so nobody knows the result until the end. | The result appears on the quest track straight away. |

### Hosted table: during the game

- **Your role:** tap **Reveal my role** when nobody can see your screen, and **Hide my role** afterwards. It only changes when you tap it.
- **Leader:** tap names to pick the team, then tap **Propose this team**.
- **Voting:** tap **Approve** or **Reject**. You can change your vote until the last one is in. With the vote reveal on, everyone then sees all the votes together.
- **Quest cards:** team members tap **Success** or **Fail**. Everyone sees both buttons, so nobody can guess your side from your screen, but a good player tapping Fail just gets a reminder to play Success. With the quest card reveal on, the cards then turn over one at a time.
- **Lady of the Lake and Assassin:** when it's your turn, tap a name and confirm. The Lady's answer stays with your role, so reveal your role to read it.
- **The table:** the seat list shows the leader, the team and who has voted. The vote record shows every past vote. Leadership passes down the seat list, which is in the order the host set in the lobby.
- **Game over:** all roles are revealed, with a recap of every quest. The host taps **New game, same table** to play again.

### Hosted table: if something goes wrong

- **Lost signal or locked phone:** the page reconnects by itself when it can.
- **Closed the browser:** open the site again on the same phone and you get your seat back.
- **Dead phone or different device:** open the invite link, join with exactly the same name, and the host taps **Let back in**. A private or incognito window also needs this if it was closed.
- **Host gone:** the first connected player gets the host's buttons until the host returns.
- **Game stuck:** if a player has gone for good, the host can tap **End game**. There is no winner, all roles are revealed, and you can start a new game.
- **Server restart:** the game comes back when phones reconnect. Keep the page open and give it a moment.
- **Joining late:** you can watch the game in progress, and play once the host starts a new one.
- **Leaving:** tap **Leave**. During a game your seat stays open, so you can come back.

### One device

1. Tap **Play on one device**. Set the number of players and enter names in seating order, going round the table.
2. Choose the roles and the table options, then tap **Deal roles**.
3. Pass the phone round. Each player taps **Show my role**, reads it while others look away, then taps **Hide and pass on**.
4. **Team:** after discussion, the leader taps names and **Propose this team**.
5. **Vote:** on the count of three, everyone shows thumbs up or thumbs down. Tap each player who showed thumbs down, then **Record vote**.
6. **Quest:** pass the phone to each team member, who secretly taps **Success** or **Fail**.
7. **Lady of the Lake:** if in play, hand the phone to the holder, who taps a player, reads the answer, then taps **Hide and pass on**.
8. **The end:** if good completes three quests, evil reveals itself and talks it over, then the Assassin taps one name. Tap **Play again** to keep the same names.

One-device games aren't saved. Closing or reloading the page ends the game, so keep it open. Once the page has loaded, it doesn't need the internet.

## How it works

| File | What it does |
|---|---|
| `server.js` | The referee. It deals the roles, counts votes and quest cards, and tells each phone only what that player may know. No phone, including the host's, can read anyone else's role until the game ends. Each phone does hold the encrypted saved copy described below, but can't open it. |
| `public/game.js` | The rules, shared by the server and one-phone mode so both follow exactly the same rules. |
| `public/index.html` | Everything players see: all the screens and all the styling. |
| `public/images/` | The artwork, credited in `CREDITS.md`. |
| `docs/screenshots/` | The pictures in this README, from sample games. They aren't used by the site. |
| `CHANGELOG.md` | What changed in each version. |
| `CREDITS.md` | The title, artist and source of each image. |

The server and the phones stay connected through **WebSockets**, a live two-way connection, so every phone updates the moment anyone votes. The **Socket.IO** library handles this, and it reconnects automatically if a phone's signal drops.

**Saved tables:** tables live in the server's memory, and there is no database. After every change, the server encrypts the table with `TABLE_KEY` and sends each phone a copy, which players can't read or alter. After a restart, the first phone to reconnect hands its copy back and the table is restored.

**Invite links:** a phone rejoins its saved table automatically, unless it opens an invite link to a different table. Then the link wins.

**Seats:** each browser tab has a private player ID that is never shown to other players. A reopened tab proves a seat is its own with an ID that browser used before. A new device has no such ID, so the host decides.

**The look:** the colours, fonts and layout are in the `<style>` block at the top of `public/index.html`. `ROLE_ART` in the same file matches each role to its portrait, and CSS tints the portraits blue and silver for good, crimson and black for evil.

**Portraits:** there are 6 Loyal Servant and 4 Minion portraits, enough for the largest table. They are shuffled at each deal and each number is sent only to its own player, so a portrait says nothing about who else holds that role.

**Animations:** the page is rebuilt on every update, so `fx()` in `public/index.html` compares each render with the last and marks only what changed. That stops animations replaying on every vote. Screens covered by a reveal save their animations until it closes.

**Reveals:** each phone notices new votes and quest results itself, so a reload doesn't replay them. Every phone turns the quest cards over in the same order, which is worked out from the table code and says nothing about who played what.

## Run it on your own computer

You need **Node.js** 20 or newer, the program that runs JavaScript outside a browser. Download the version marked "LTS" (Long-Term Support, the stable one) from https://nodejs.org and install it. **npm** (Node Package Manager) comes with it and downloads the two libraries this project uses.

1. Get the project folder, either by downloading it or with `git clone`.
2. Open a terminal in that folder. On Windows: open the folder in File Explorer, click the address bar, type `cmd`, and press Enter.
3. Run `npm install` once. It creates a `node_modules` folder.
4. Run `npm start`. You should see `Round Table is running at http://localhost:3000`.
5. Open http://localhost:3000 in your browser.

Press `Ctrl + C` in the terminal to stop the server.

You will also see a warning that `TABLE_KEY` is not set. The game works fine without it, but tables won't survive a restart. To test saved tables, set any value first. In `cmd`, run `set TABLE_KEY=local-test-only` before `npm start`.

**Testing alone:** you need at least 5 players, and each browser tab counts as one. Host a table in the first tab, then open 4 more tabs and go to the same address. Each new tab joins your table automatically as a new player, such as "Aina 2". Open new tabs rather than using **Duplicate tab**, which should copy the player's ID and count as the same player.

**Friends on the same Wi-Fi** can play without putting the site online:

1. Find your computer's local IP (Internet Protocol) address. On Windows, run `ipconfig` and look for "IPv4 Address", for example `192.168.1.23`.
2. Friends open `http://192.168.1.23:3000` on their phones.
3. If Windows asks whether to allow Node.js through the firewall, allow it on private networks.

## Put it on the internet for free (Render)

**Render** hosts the server so anyone can open a normal `https://` link. You need the project in a GitHub repository, which can be private. Don't upload `node_modules`; `.gitignore` already excludes it.

1. Make a free account at https://render.com, ideally by signing in with GitHub.
2. If you signed in another way, such as Google, link GitHub first: open **Account settings**, then under **Git Deployment Credentials** click **Add credential** and choose **GitHub**. Allow pop-ups if your browser blocks the window.
3. Click **New**, then **Web Service**, and pick your repository. If it isn't listed, install Render's GitHub app and choose **Only select repositories**, so Render can only see this project.
4. Fill in these settings:
   - **Language:** Node
   - **Branch:** `main`
   - **Region:** the one closest to your players (this can't be changed later)
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free. Check this one, because Render may preselect a paid plan. The price at the bottom of the page should say **$0 / month**.
5. Under **Environment Variables**, add `TABLE_KEY` and click **Generate** for its value. This secret lets games survive a server restart. Never put it in the code, and keep the same value afterwards, because changing it makes saved tables unreadable.
6. Click **Deploy Web Service**. After a few minutes the page shows **Live**, with a link like `https://round-table-xxxx.onrender.com`. That is your website. The log mentions `localhost`, which is normal.

### Updating the site

Every push to `main` makes Render redeploy automatically, which restarts the server. Games in progress come back when phones reconnect, but it's still best not to push during a game.

To push a change that doesn't affect the site, such as editing this file, put `[skip render]` in the commit message and Render won't redeploy.

### Link previews

The preview shown when you share the link comes from the `og:` tags at the top of `public/index.html`. They contain this site's address, so change them if you deploy somewhere else.

### Limits of the free plan

- After 15 minutes with no traffic, the server goes to sleep. The next visitor waits about a minute while it wakes up. **Open the site a minute before game night.** During a game, the live connections keep it awake.
- If the server restarts (sleep, redeploy, or Render's own maintenance), open tables come back as phones reconnect, as long as `TABLE_KEY` is set and stays the same.
- The free plan includes 750 running hours a month, and a sleeping server doesn't use them.

## Known limitations

- Saved tables are encrypted copies kept on the phones, so a table is lost if no phone that was at it comes back. Saved copies expire after 6 hours.
- After a restart, a table comes back from the newest copy that reaches the server before the next move. A phone that missed the last update, or a player replaying an old copy, could roll the game back. That is fine among friends.
- If nobody seated at a table is online, there is no host to ask, so anyone with the code and a player's exact name can take that seat. A public version would need proper accounts.
- There are no automated tests in this repository. Changes have been tested by playing full games with scripted players in a browser, including a real restart on Render in the middle of a vote.
- Testing so far has used Chromium's phone emulation, not physical phones. iPhone Safari is untested, and so is the wait when a sleeping server wakes up during a game.
- Each player taps **Continue** on the reveals in their own time, and the game doesn't wait for them.

## Credits

All artwork is public domain, and none of it comes from the official Avalon board game. See [CREDITS.md](CREDITS.md) for each image's title, artist and source. *The Resistance: Avalon* itself is a game by Don Eskridge, and this is an unofficial fan project.
