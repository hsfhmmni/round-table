# Round Table

Avalon for 5 to 10 players. Everyone opens one website on their own phone, joins a table with a four-letter code, and sees only their own role. Votes and quest cards stay secret. There is also a one-phone mode for when the internet is bad.

## How it works

The project has two halves:

- **The server** (`server.js`) is the referee. It deals the roles, keeps them secret, counts votes and quest cards, and tells each phone only what that player is allowed to know. No phone, including the host's, ever receives anyone else's role.
- **The page** (`public/index.html`) is what players see in their browser. It shows the board and sends each player's moves to the server.
- **The rules** (`public/game.js`) are shared by both halves, so the server and the one-phone mode follow exactly the same rules.

The server and the phones stay connected through **WebSockets**, a live two-way connection, so every phone updates the moment anyone votes. The **Socket.IO** library handles this, and it reconnects automatically if a phone's signal drops.

## 1. Try it on your own computer

You need **Node.js**, the program that runs JavaScript outside a browser. Download the version marked "LTS" (Long-Term Support, the stable one) from https://nodejs.org and install it. **npm** (Node Package Manager) comes with it and downloads the two libraries this project uses.

1. Unzip the project folder.
2. Open a terminal in that folder. On Windows: open the folder in File Explorer, click the address bar, type `cmd`, and press Enter.
3. Run `npm install` once. It creates a `node_modules` folder.
4. Run `npm start`. You should see `Round Table is running at http://localhost:3000`.
5. Open http://localhost:3000 in your browser.

To test alone, open several **separate browser windows**, one normal and the others private/incognito. Each window counts as a different player. Two tabs in the same window also work.

**Friends on the same Wi-Fi** can play without putting the site online:

1. Find your computer's local IP (Internet Protocol) address. On Windows, run `ipconfig` and look for "IPv4 Address", for example `192.168.1.23`.
2. Friends open `http://192.168.1.23:3000` on their phones.
3. If Windows asks whether to allow Node.js through the firewall, allow it on private networks.

Press `Ctrl + C` in the terminal to stop the server.

## 2. Put it on the internet for free (Render)

**Render** hosts the server so anyone can open a normal `https://` link.

1. Make a free GitHub account. Create a new repository and upload everything in this folder **except** `node_modules`.
2. Make a free account at https://render.com and sign in with GitHub.
3. Click **New → Web Service** and pick your repository.
4. Fill in these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Under **Environment Variables**, add `TABLE_KEY` and click **Generate** for its value. This secret lets games survive a server restart. Never put it in the code.
6. Click **Deploy**. After a few minutes you get a link like `https://round-table-xxxx.onrender.com`. That is your website.

Every time you push a change to GitHub, Render redeploys the site automatically.

### Limits of the free plan

- After 15 minutes with no visitors, the server goes to sleep. The next visitor waits about a minute while it wakes up. **Open the site a minute before game night.** During a game, the live connections keep it awake.
- If the server restarts (sleep, redeploy, or Render's own maintenance), open tables come back as phones reconnect, as long as `TABLE_KEY` is set and stays the same.
- The free plan includes 750 running hours a month, far more than a game group needs.

## Playing

1. The host taps **Host a table** and shares the invite link (or reads out the code).
2. Everyone opens the link, types their name and taps **Join table**.
3. The host chooses roles and taps **Deal roles and start**. With 5 players, only two evil roles fit, and the page tells you if too many are switched on.
4. If someone closes their browser mid-game, they open the site again on the same phone and get their seat back automatically.
5. If someone's phone dies, they join from another device with **exactly the same name**, and the host taps **Let back in**.

The **Lady of the Lake** is an optional switch in the lobby for 7 or more players. After quests 2, 3 and 4, the holder secretly checks one player's loyalty, then the card passes to that player. Past holders can't be checked.

## Known limitations

- Saved tables are encrypted copies kept on the phones, so a table is lost if no phone that was at it comes back. Saved copies expire after 6 hours.
- After a restart, a table comes back from the newest copy that reaches the server before the next move. A phone that missed the last update, or a player replaying an old copy, could roll the game back. That is fine among friends.
- If nobody seated at a table is online, there is no host to ask, so anyone with the code and a player's exact name can take that seat. A public version would need proper accounts.
