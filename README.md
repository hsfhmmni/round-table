# Round Table

Avalon for 5 to 10 players, with a dark medieval look. Everyone opens one website on their own phone, joins a table with a four-letter code, and sees only their own role. Votes and quest cards stay secret. There is also a one-phone mode for when the internet is bad.

**Play it:** https://round-table-le0j.onrender.com

## Features

- **Secret roles on every phone:** Merlin, Percival, Loyal Servant, Assassin, Morgana, Mordred, Oberon and Minion. The host chooses which optional roles are in play.
- **Lady of the Lake:** an optional switch for 7 or more players.
- **Games survive a server restart:** phones reconnect and the table comes back.
- **Seat protection:** a name alone can't take someone's seat.
- **One-phone mode:** pass a single phone round the table, with team votes by thumbs up or down.
- **Public-domain artwork:** Arthurian paintings and illustrations, listed in [CREDITS.md](CREDITS.md).

## Playing

1. The host taps **Host a table** and shares the invite link (or reads out the code).
2. Everyone opens the link, types their name and taps **Join table**.
3. The host chooses roles and taps **Deal roles and start**. With 5 players, only two evil roles fit, and the page tells you if too many are switched on.
4. If someone closes their browser mid-game, they open the site again on the same phone and get their seat back automatically. This doesn't work from a private or incognito window, which forgets the player once it closes.
5. If someone's phone dies, they join from another device with **exactly the same name**, and the host taps **Let back in**. If the host is away, the first connected player gets that button.

The **Lady of the Lake** is off by default. After quests 2, 3 and 4, the holder secretly checks one player's loyalty, then the card passes to that player. Past holders can't be checked. Who checked whom is public, but only the holder sees the answer.

## How it works

| File | What it does |
|---|---|
| `server.js` | The referee. It deals the roles, counts votes and quest cards, and tells each phone only what that player may know. No phone, including the host's, receives anyone else's role until the game ends. |
| `public/game.js` | The rules, shared by the server and one-phone mode so both follow exactly the same rules. |
| `public/index.html` | Everything players see: all the screens and all the styling. |
| `public/images/` | The artwork, credited in `CREDITS.md`. |

The server and the phones stay connected through **WebSockets**, a live two-way connection, so every phone updates the moment anyone votes. The **Socket.IO** library handles this, and it reconnects automatically if a phone's signal drops.

**Saved tables:** tables live in the server's memory, and there is no database. After every change, the server encrypts the table with `TABLE_KEY` and sends each phone a copy, which players can't read or alter. After a restart, the first phone to reconnect hands its copy back and the table is restored.

**Seats:** each browser tab has a private player ID that is never shown to other players. A reopened tab proves a seat is its own with an ID that browser used before. A new device has no such ID, so the host decides.

**The look:** the colours, fonts and layout are in the `<style>` block at the top of `public/index.html`. `ROLE_ART` in the same file matches each role to its portrait, and CSS tints the portraits blue and silver for good, crimson and black for evil.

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

Every push to `main` makes Render redeploy automatically, which restarts the server. Games in progress should come back when phones reconnect, but it's still best not to push during a game.

To push a change that doesn't affect the site, such as editing this file, put `[skip render]` in the commit message and Render won't redeploy.

### Limits of the free plan

- After 15 minutes with no traffic, the server goes to sleep. The next visitor waits about a minute while it wakes up. **Open the site a minute before game night.** During a game, the live connections keep it awake.
- If the server restarts (sleep, redeploy, or Render's own maintenance), open tables come back as phones reconnect, as long as `TABLE_KEY` is set and stays the same.
- The free plan includes 750 running hours a month, and a sleeping server doesn't use them.

## Known limitations

- Saved tables are encrypted copies kept on the phones, so a table is lost if no phone that was at it comes back. Saved copies expire after 6 hours.
- After a restart, a table comes back from the newest copy that reaches the server before the next move. A phone that missed the last update, or a player replaying an old copy, could roll the game back. That is fine among friends.
- If nobody seated at a table is online, there is no host to ask, so anyone with the code and a player's exact name can take that seat. A public version would need proper accounts.
- There are no automated tests in this repository. Changes have been tested by playing games with scripted players in a browser.

## Credits

All artwork is public domain, and none of it comes from the official Avalon board game. See [CREDITS.md](CREDITS.md) for each image's title, artist and source. Avalon itself is a game by Don Eskridge, and this is an unofficial fan project.
