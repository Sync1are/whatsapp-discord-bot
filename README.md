# WhatsApp & Discord AI Bot 🤖

An auto-reply bot for both WhatsApp and Discord DMs powered by Ollama AI. You can whitelist specific contacts or users to have the AI respond on your behalf.

---

## Prerequisites

- **Node.js** v18 or higher → https://nodejs.org
- **Google Chrome** (used by whatsapp-web.js under the hood)
- Supported **Ollama Cloud** host or local Ollama instance → https://ollama.com

---

## Setup (5 minutes)

### 1. Install dependencies
```bash
npm install
```
> First install might take a little while as it downloads a headless Chromium for WhatsApp.

### 2. Configure your Secrets (`.env`)
Create a `.env` file in the root directory and add your Discord User Token to keep it secure:
```env
DISCORD_USER_TOKEN=your_discord_token_here
```

**How to get your Discord User Token** (Use at your own risk!):
1. Open Discord in your web browser and log in.
2. Open Developer Tools (F12 or Ctrl+Shift+I).
3. Go to the **Network** tab.
4. Filter by `api` or `science`.
5. Click on an API request.
6. Look at the **Headers** -> **Request Headers** for the `authorization` header. That value is your token.

### 3. Configure the bot (`config.js`)
Open `config.js` and fill in:
- `OLLAMA_HOST` — your Ollama Cloud URL or local endpoint
- `OLLAMA_MODEL` — the model to use (e.g., gemma3:4b-cloud, llama3)

**WhatsApp Settings:**
- `WHATSAPP_ALLOWED_CONTACTS` — phone numbers to reply to (with country code, no `+` or spaces)
- `WHATSAPP_AI_SYSTEM_PROMPT` — describe how the AI should sound like you

**Discord Settings:**
- `DISCORD_ALLOWED_USER_IDS` — Discord user IDs to reply to. Leave as `[]` to reply to all DMs.
- `DISCORD_AI_SYSTEM_PROMPT` — describe how the AI should sound like you

### 4. Run it
```bash
npm start
```
or for development (auto-restarts on save):
```bash
npm run dev
```

**WhatsApp Login**: A QR code will appear in the terminal. Open WhatsApp on your phone:
**Settings → Linked Devices → Link a Device** and scan it.

✅ Done! The bot will now auto-reply to whitelisted contacts on both WhatsApp and Discord.

---

## Keeping it running 24/7 (optional)

Use **pm2** to keep the bot alive:

```bash
npm install -g pm2
pm2 start index.js --name wa-discord-bot
pm2 save
pm2 startup   # auto-start on reboot
```

---

## Notes & Tips

- **WhatsApp Session is saved** in `.wwebjs_auth/` — no QR scan needed after first time.
- **Conversation memory** resets when you restart the bot (configurable via `MAX_HISTORY_TURNS`).
- If you find your account getting flagged on either platform, consider adding longer delays in `REPLY_DELAY_MS`.
- To **pause the bot** for a specific person, just remove their number/ID from the allowed list and restart.

---

## ⚠️ Important Warnings

- **Discord**: Using "selfbots" (automating personal user accounts instead of Bot accounts) violates Discord's Terms of Service and carries a high risk of your account being banned.
- **WhatsApp**: Using unofficial WhatsApp automation on personal accounts violates WhatsApp's Terms of Service and carries a risk of your number being banned. 

**Use completely at your own risk. Never share your Discord User Token with anyone.**
