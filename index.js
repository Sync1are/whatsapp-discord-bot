const { Client: WhatsAppClient, LocalAuth } = require("whatsapp-web.js");
const { Client: DiscordClient } = require("discord.js-selfbot-v13");
const qrcode = require("qrcode-terminal");
const { Ollama } = require("ollama");
const config = require("./config");

// ── Ollama client ─────────────────────────────────────────────────────────────
const ollama = new Ollama({ host: config.OLLAMA_HOST });

// ── Conversation memory ───────────────────────────────────────────────────────
const conversationHistory = {};

function getHistory(userId) {
  if (!conversationHistory[userId]) conversationHistory[userId] = [];
  return conversationHistory[userId];
}

function addToHistory(userId, role, content) {
  const history = getHistory(userId);
  history.push({ role, content });
  const maxMessages = config.MAX_HISTORY_TURNS * 2;
  if (history.length > maxMessages) history.splice(0, history.length - maxMessages);
}

// ── AI reply generator ────────────────────────────────────────────────────────
async function generateReply(userId, username, incomingMessage, systemPromptTemplate) {
  addToHistory(userId, "user", incomingMessage);

  const systemPrompt = systemPromptTemplate.replace("{{name}}", username);

  const messages = [
    { role: "system", content: systemPrompt },
    ...getHistory(userId),
  ];

  const response = await ollama.chat({
    model: config.OLLAMA_MODEL,
    messages,
  });

  const reply = response.message.content;
  addToHistory(userId, "assistant", reply);
  return reply;
}

// ══════════════════════════════════════════════════════════════════════════════
// WHATSAPP BOT
// ══════════════════════════════════════════════════════════════════════════════
const waClient = new WhatsAppClient({
  authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

waClient.on("qr", (qr) => {
  console.log("\n📱 Scan this QR code with WhatsApp to log in:\n");
  qrcode.generate(qr, { small: true });
});

waClient.on("authenticated", () => {
  console.log("✅ WhatsApp Authenticated! Session saved — no QR needed next time.");
});

waClient.on("ready", () => {
  console.log(`\n🟢 WhatsApp AI Bot is running!`);
  console.log(`📋 Replying to: ${config.WHATSAPP_ALLOWED_CONTACTS.join(", ")}\n`);
});

waClient.on("message", async (msg) => {
  try {
    if (msg.from.endsWith("@g.us") && !config.WHATSAPP_REPLY_IN_GROUPS) return;

    const senderId = msg.from.replace("@c.us", "");
    if (!config.WHATSAPP_ALLOWED_CONTACTS.includes(senderId)) return;

    if (msg.type !== "chat") {
      if (config.REPLY_TO_NON_TEXT) {
        await msg.reply(config.NON_TEXT_FALLBACK_MESSAGE);
      }
      return;
    }

    const messageBody = msg.body.trim();
    if (!messageBody) return;

    const contact = await msg.getContact();
    const contactName = contact.pushname || senderId;

    console.log(`💬 [WhatsApp - ${contactName}] ${messageBody}`);

    if (config.REPLY_DELAY_MS > 0) {
      await new Promise((r) => setTimeout(r, config.REPLY_DELAY_MS));
    }

    const reply = await generateReply(msg.from, contactName, messageBody, config.WHATSAPP_AI_SYSTEM_PROMPT);
    await msg.reply(reply);

    console.log(`🤖 [WA] → ${reply}\n`);
  } catch (err) {
    console.error("❌ WhatsApp Error handling message:", err.message);
  }
});

waClient.on("disconnected", (reason) => {
  console.warn("⚠️  WhatsApp Disconnected:", reason);
  process.exit(1);
});

// ══════════════════════════════════════════════════════════════════════════════
// DISCORD BOT
// ══════════════════════════════════════════════════════════════════════════════
const discordClient = new DiscordClient();

discordClient.on("ready", () => {
  console.log(`\n🟣 Discord AI Selfbot running as: ${discordClient.user.tag}`);
  if (config.DISCORD_ALLOWED_USER_IDS.length > 0) {
    console.log(`📋 Replying to user IDs: ${config.DISCORD_ALLOWED_USER_IDS.join(", ")}`);
  } else {
    console.log("📋 Replying to: ALL DMs");
  }
  console.log();
});

discordClient.on("messageCreate", async (msg) => {
  try {
    if (msg.channel.type !== "DM") return;
    if (msg.author.id === discordClient.user.id) return;
    if (msg.author.bot) return;
    if (config.DISCORD_ALLOWED_USER_IDS.length > 0 && !config.DISCORD_ALLOWED_USER_IDS.includes(msg.author.id)) return;

    if (!msg.content.trim()) {
      if (config.REPLY_TO_NON_TEXT) {
        await new Promise((r) => setTimeout(r, config.REPLY_DELAY_MS));
        await msg.channel.send(config.NON_TEXT_FALLBACK_MESSAGE);
      }
      return;
    }

    const username = msg.author.displayName || msg.author.username;
    const text = msg.content.trim();

    console.log(`💬 [Discord - ${username}] ${text}`);

    await msg.channel.sendTyping();

    if (config.REPLY_DELAY_MS > 0) {
      await new Promise((r) => setTimeout(r, config.REPLY_DELAY_MS));
    }

    const reply = await generateReply(msg.author.id, username, text, config.DISCORD_AI_SYSTEM_PROMPT);
    await msg.channel.send(reply);

    console.log(`🤖 [DC] → ${reply}\n`);
  } catch (err) {
    console.error("❌ Discord Error handling message:", err.message);
  }
});

discordClient.on("disconnect", () => {
  console.warn("⚠️  Discord Disconnected");
  process.exit(1);
});

// ══════════════════════════════════════════════════════════════════════════════
// INITIALIZE BOTH CLIENTS
// ══════════════════════════════════════════════════════════════════════════════

console.log(`🧠 Model: ${config.OLLAMA_MODEL} via ${config.OLLAMA_HOST}`);

waClient.initialize();

if (config.DISCORD_USER_TOKEN === "YOUR_DISCORD_USER_TOKEN_HERE") {
  console.error("❌ Please set your DISCORD_USER_TOKEN in config.js first!");
} else {
  discordClient.login(config.DISCORD_USER_TOKEN);
}
