import { SlashCommandBuilder } from 'discord.js';

const dayChoices = [
  ['1日目', '1日目'],
  ['2日目', '2日目'],
  ['3日目', '3日目'],
];

const categoryChoices = [
  ['対戦', '対戦'],
  ['大会', '大会'],
  ['作業', '作業'],
  ['鑑賞', '鑑賞'],
  ['交流', '交流'],
  ['飲食', '飲食'],
  ['頒布', '頒布'],
  ['その他', 'その他'],
];

const sensitiveChoices = [
  ['いいえ', 'FALSE'],
  ['はい', 'TRUE'],
];

const editableFields = [
  ['企画名', 'title'],
  ['日付', 'date'],
  ['開始時刻', 'start_time'],
  ['終了時刻', 'end_time'],
  ['場所', 'location'],
  ['説明', 'summary'],
  ['カテゴリ', 'category'],
  ['センシティブ', 'sensitive'],
];

function jaOption(option, jaName, jaDescription) {
  option.setNameLocalizations({ ja: jaName });
  option.setDescriptionLocalizations({ ja: jaDescription });
  return option;
}

export const commands = [
  new SlashCommandBuilder()
    .setName('event-register')
    .setNameLocalizations({ ja: '企画登録' })
    .setDescription('Register a new event')
    .setDescriptionLocalizations({ ja: '新しい企画を登録します' })
    .addStringOption((option) =>
      jaOption(
        option.setName('title').setDescription('Event title').setRequired(true),
        '企画名',
        '企画名を入力します'
      )
    )
    .addStringOption((option) => {
      option
        .setName('date')
        .setDescription('Camp day')
        .setRequired(true)
        .setNameLocalizations({ ja: '日付' })
        .setDescriptionLocalizations({ ja: '何日目かを選びます' });
      for (const [name, value] of dayChoices) {
        option.addChoices({ name, value });
      }
      return option;
    })
    .addStringOption((option) =>
      jaOption(
        option.setName('start_time').setDescription('Start time in HH:MM').setRequired(true),
        '開始時刻',
        'HH:MM 形式で入力します'
      )
    )
    .addStringOption((option) =>
      jaOption(
        option.setName('end_time').setDescription('End time in HH:MM or 未定').setRequired(true),
        '終了時刻',
        'HH:MM または 未定 を入力します'
      )
    )
    .addStringOption((option) =>
      jaOption(
        option.setName('location').setDescription('Location').setRequired(true),
        '場所',
        '開催場所を入力します'
      )
    )
    .addStringOption((option) =>
      jaOption(
        option.setName('summary').setDescription('Summary').setRequired(true),
        '説明',
        '企画の説明を入力します'
      )
    )
    .addStringOption((option) => {
      option
        .setName('category')
        .setDescription('Category')
        .setRequired(true)
        .setNameLocalizations({ ja: 'カテゴリ' })
        .setDescriptionLocalizations({ ja: 'カテゴリを選びます' });
      for (const [name, value] of categoryChoices) {
        option.addChoices({ name, value });
      }
      return option;
    })
    .addStringOption((option) => {
      option
        .setName('sensitive')
        .setDescription('Sensitive or not')
        .setRequired(true)
        .setNameLocalizations({ ja: 'センシティブ' })
        .setDescriptionLocalizations({ ja: 'センシティブ企画かどうかを選びます' });
      for (const [name, value] of sensitiveChoices) {
        option.addChoices({ name, value });
      }
      return option;
    }),

  new SlashCommandBuilder()
    .setName('event-edit')
    .setNameLocalizations({ ja: '企画修正' })
    .setDescription('Edit an existing event')
    .setDescriptionLocalizations({ ja: '既存の企画を修正します' })
    .addStringOption((option) =>
      jaOption(
        option.setName('id').setDescription('Event ID like K001').setRequired(true),
        '企画番号',
        'K001 のような企画番号を入力します'
      )
    )
    .addStringOption((option) => {
      option
        .setName('field')
        .setDescription('Field to edit')
        .setRequired(true)
        .setNameLocalizations({ ja: '修正項目' })
        .setDescriptionLocalizations({ ja: '修正したい項目を選びます' });
      for (const [name, value] of editableFields) {
        option.addChoices({ name, value });
      }
      return option;
    })
    .addStringOption((option) =>
      jaOption(
        option.setName('value').setDescription('New value').setRequired(true),
        '新しい値',
        '修正後の値を入力します'
      )
    ),

  new SlashCommandBuilder()
    .setName('event-delete')
    .setNameLocalizations({ ja: '企画削除' })
    .setDescription('Delete an existing event')
    .setDescriptionLocalizations({ ja: '既存の企画を削除します' })
    .addStringOption((option) =>
      jaOption(
        option.setName('id').setDescription('Event ID like K001').setRequired(true),
        '企画番号',
        '削除する企画番号を入力します'
      )
    ),

  new SlashCommandBuilder()
    .setName('event-list')
    .setNameLocalizations({ ja: '企画一覧' })
    .setDescription('Show event list')
    .setDescriptionLocalizations({ ja: '登録されている企画一覧を表示します' }),
];