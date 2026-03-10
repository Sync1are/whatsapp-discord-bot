// ═══════════════════════════════════════════════════════════════
//  WhatsApp & Discord AI Bot — Configuration
//  Edit this file to customise the bot's behaviour.
// ═══════════════════════════════════════════════════════════════

require('dotenv').config();

module.exports = {
  // ── 1. YOUR OLLAMA CLOUD HOST ──────────────────────────────────
  // The URL to your Ollama cloud or local instance.
  OLLAMA_HOST: "http://127.0.0.1:11434",

  // ── 2. OLLAMA MODEL ──────────────────────────────────────────────
  // The LLM model you want to use (e.g., llama3, mistral, llama2).
  OLLAMA_MODEL: "gemma3:4b-cloud",

  // =================================================================
  // WHATSAPP SETTINGS
  // =================================================================

  // Phone numbers (with country code, no + or spaces) to auto-reply to.
  WHATSAPP_ALLOWED_CONTACTS: [

    "919336637908",
  ],

  // Describe how the AI should behave when replying on WhatsApp.
  WHATSAPP_AI_SYSTEM_PROMPT: `You are replying on behalf of Synclare on WhatsApp.
You are talking to {{name}}.

Guidelines:
- Keep replies concise and conversational — this is WhatsApp, not email.
- Match Synclare's tone: friendly, smart, a bit casual, multilingual (English/Hindi/Spanish/German).
- Don't reveal you are an AI unless directly asked.
- If asked something you don't know (personal plans, etc.), say you'll get back to them.
- Never send long paragraphs — break into short punchy messages if needed.
- Use emojis sparingly and naturally.`,

  // Set to true to also reply in group chats (not recommended).
  WHATSAPP_REPLY_IN_GROUPS: false,

  // =================================================================
  // DISCORD SETTINGS
  // =================================================================

  // See README.md for how to get this from your browser.
  DISCORD_USER_TOKEN: process.env.DISCORD_USER_TOKEN,

  // Discord user IDs (strings) to auto-reply to. Leave as [] to reply to ALL DMs.
  DISCORD_ALLOWED_USER_IDS: [
    "123456789012345678",

  ],

  // Describe how the AI should behave when replying on Discord.
  DISCORD_AI_SYSTEM_PROMPT: `You are replying on behalf of Synclare on Discord.
You are talking to {{name}}.

Guidelines:
- Keep replies concise and conversational — this is Discord DMs, not email.
- Match Synclare's tone: friendly, smart, casual, a little witty.
- You speak English, Hindi, Spanish, and German — match the language the person writes in.
- Don't reveal you are an AI unless directly asked.
- If asked about personal plans or things you wouldn't know, say you'll get back to them.
- Use Discord markdown naturally (bold, italics) but don't overdo it.
- Avoid walls of text — keep it punchy.`,

  // =================================================================
  // SHARED SETTINGS
  // =================================================================

  // Milliseconds to wait before sending (makes it feel more human).
  REPLY_DELAY_MS: 2000,

  // How many back-and-forth exchanges to remember per contact/user.
  MAX_HISTORY_TURNS: 10,

  // Should the bot respond to non-text messages?
  REPLY_TO_NON_TEXT: true,
  NON_TEXT_FALLBACK_MESSAGE: "Hey! I can only read text messages right now 😅",
};
