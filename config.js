import 'dotenv/config';

const required = [
  'DISCORD_TOKEN',
  'APPLICATION_ID',
  'GUILD_ID',
  'APPS_SCRIPT_URL',
  'BOT_API_TOKEN',
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const config = {
  discordToken: process.env.DISCORD_TOKEN,
  applicationId: process.env.APPLICATION_ID,
  guildId: process.env.GUILD_ID,
  appsScriptUrl: process.env.APPS_SCRIPT_URL,
  botApiToken: process.env.BOT_API_TOKEN,
};
