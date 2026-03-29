import {
  Client,
  GatewayIntentBits,
} from 'discord.js';
import { callAppsScript } from './api.js';
import { config } from './config.js';

const SITE_URL = 'https://gassyuku-kikaku-site.ionknowledge869.workers.dev/';

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

function hostNameFromInteraction(interaction) {
  return interaction.member?.nickname || interaction.user.globalName || interaction.user.username;
}

function sensitiveJa(value) {
  return value === 'TRUE' ? 'はい' : 'いいえ';
}

function listSummaryLines(events) {
  if (!events.length) {
    return ['登録されている企画はありません。'];
  }

  return events.map((event) =>
    `【${event.id}】${event.title} / ${event.date} ${event.start_time} / ${event.location} / ${event.host}`
  );
}

function formatEventPeriod(event) {
  return `${event.date} ${event.start_time}〜${event.end_time}`;
}

function eventPublicLines(event) {
  return [
    `【${event.title}】`,
    `🆔 ${event.id}`,
    `👤 主催: ${event.host}`,
    `🗓️ 日時: ${formatEventPeriod(event)}`,
    `📍 場所: ${event.location}`,
    `🏷️ カテゴリ: ${event.category}`,
    `⚠️ センシティブ: ${sensitiveJa(event.sensitive)}`,
    '',
    '📝 説明',
    event.summary,
    '',
    '🔗 企画サイト',
    SITE_URL,
  ];
}

function registerNotificationLines(event) {
  return [
    '📢 企画が立てられました！',
    '',
    ...eventPublicLines(event),
  ];
}

function editNotificationLines(event) {
  return [
    '✏️ 企画が修正されました！',
    '',
    ...eventPublicLines(event),
  ];
}

function deleteNotificationLines(result, deletedBy) {
  return [
    '🗑️ 企画が削除されました',
    '',
    `【${result.title}】`,
    `🆔 ${result.id}`,
    `👤 削除者: ${deletedBy}`,
    '',
    '🔗 企画サイト',
    SITE_URL,
  ];
}

async function sendChannelNotification(interaction, lines) {
  if (!interaction.channel || !interaction.channel.isTextBased()) {
    throw new Error('通知先チャンネルに送信できませんでした。');
  }

  await interaction.channel.send(lines.join('\n'));
}

client.once('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    if (interaction.commandName === 'event-register') {
      await interaction.deferReply({ ephemeral: true });

      const data = {
        title: interaction.options.getString('title', true),
        date: interaction.options.getString('date', true),
        start_time: interaction.options.getString('start_time', true),
        end_time: interaction.options.getString('end_time', true),
        location: interaction.options.getString('location', true),
        summary: interaction.options.getString('summary', true),
        host: hostNameFromInteraction(interaction),
        owner_id: interaction.user.id,
        category: interaction.options.getString('category', true),
        sensitive: interaction.options.getString('sensitive', true),
      };

      const result = await callAppsScript('register', data);

      await interaction.editReply(`登録しました: ${result.event.id}`);

      try {
        await sendChannelNotification(interaction, registerNotificationLines(result.event));
      } catch (notifyError) {
        await interaction.followUp({
          content: `企画の登録自体は成功しましたが、公開通知の送信に失敗しました: ${notifyError.message}`,
          ephemeral: true,
        });
      }
      return;
    }

    if (interaction.commandName === 'event-edit') {
      await interaction.deferReply({ ephemeral: true });

      const id = interaction.options.getString('id', true);
      const field = interaction.options.getString('field', true);
      let value = interaction.options.getString('value', true);

      if (field === 'sensitive') {
        const normalized = value.trim();
        if (normalized === 'はい') value = 'TRUE';
        if (normalized === 'いいえ') value = 'FALSE';
      }

      const result = await callAppsScript('edit', {
        id,
        field,
        value,
        owner_id: interaction.user.id,
      });

      await interaction.editReply(`修正しました: ${result.event.id}`);

      try {
        await sendChannelNotification(interaction, editNotificationLines(result.event));
      } catch (notifyError) {
        await interaction.followUp({
          content: `企画の修正自体は成功しましたが、公開通知の送信に失敗しました: ${notifyError.message}`,
          ephemeral: true,
        });
      }
      return;
    }

    if (interaction.commandName === 'event-delete') {
      await interaction.deferReply({ ephemeral: true });

      const id = interaction.options.getString('id', true);
      const result = await callAppsScript('delete', {
        id,
        owner_id: interaction.user.id,
      });

      await interaction.editReply(`削除しました: ${result.id}`);

      try {
        await sendChannelNotification(
          interaction,
          deleteNotificationLines(result, hostNameFromInteraction(interaction))
        );
      } catch (notifyError) {
        await interaction.followUp({
          content: `企画の削除自体は成功しましたが、公開通知の送信に失敗しました: ${notifyError.message}`,
          ephemeral: true,
        });
      }
      return;
    }

    if (interaction.commandName === 'event-list') {
      await interaction.deferReply({ ephemeral: true });

      const result = await callAppsScript('list', {});
      await interaction.editReply([
        '企画一覧',
        '',
        ...listSummaryLines(result.events),
      ].join('\n'));
      return;
    }
  } catch (error) {
    const message = `エラーが発生しました: ${error.message}`;
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply(message);
    } else {
      await interaction.reply({ content: message, ephemeral: true });
    }
  }
});

client.login(config.discordToken);