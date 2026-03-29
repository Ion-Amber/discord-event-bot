import { REST, Routes } from 'discord.js';
import { config } from './config.js';
import { commands } from './commands.js';

const rest = new REST({ version: '10' }).setToken(config.discordToken);

async function main() {
  await rest.put(
    Routes.applicationGuildCommands(config.applicationId, config.guildId),
    { body: commands.map((command) => command.toJSON()) }
  );

  console.log('Guild commands deployed successfully.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
