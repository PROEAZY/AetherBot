require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  openaiKey: process.env.OPENAI_API_KEY,
  logChannelId: process.env.LOG_CHANNEL_ID,
};
