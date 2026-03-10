# WhatsApp AI Bot 🤖

Auto-replies on WhatsApp using Ollama AI — only for contacts you whitelist.

---

## Prerequisites

- **Node.js** v18 or higher → https://nodejs.org
- **Google Chrome** (used by whatsapp-web.js under the hood)
- Supported **Ollama Cloud** host or local Ollama instance → https://ollama.com

---

## Setup (5 minutes)

### 1. Install dependencies
```bash
cd whatsapp-ai-bot
npm install
```
> First install takes ~2 min — it downloads a headless Chromium.

### 2. Configure the bot
Open `config.js` and fill in:
- `OLLAMA_HOST` — your Ollama Cloud URL or local endpoint
- `OLLAMA_MODEL` — the model to use (e.g., llama3)
- `ALLOWED_CONTACTS` — phone numbers to reply to (with country code, no `+`)
- `AI_SYSTEM_PROMPT` — describe how the AI should sound like you

### 3. Run it
```bash
npm start
```

A QR code will appear in the terminal. Open WhatsApp on your phone:
**Settings → Linked Devices → Link a Device** and scan it.

✅ Done! The bot will now auto-reply to whitelisted contacts.

---

## Keeping it running 24/7 (optional)

Use **pm2** to keep the bot alive:

```bash
npm install -g pm2
pm2 start index.js --name whatsapp-bot
pm2 save
pm2 startup   # auto-start on reboot
```

---

## Notes & Tips

- **Session is saved** in `.wwebjs_auth/` — no QR scan needed after first time.
- **Conversation memory** resets when you restart the bot (configurable via `MAX_HISTORY_TURNS`).
- If your number gets flagged by WhatsApp, consider adding longer delays in `REPLY_DELAY_MS`.
- To **pause the bot** for a specific contact, just remove their number from `ALLOWED_CONTACTS` and restart.

---

## ⚠️ Important

Using unofficial WhatsApp automation on personal accounts violates WhatsApp's Terms of Service and carries a risk of your number being banned. Use at your own discretion.
