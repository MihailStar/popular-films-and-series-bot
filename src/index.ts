import Bot from 'node-telegram-bot-api';
import { EOL } from 'node:os';
import { configuration } from './common/configuration.js';
/* import { sequelize } from './database/sequelize.js'; */
import { popularsCommandHandle } from './handler/populars.js';
import { startCommandHandle } from './handler/start.js';
import { createServer } from './server.js';
import { log } from './utility/log.js';

process.on('uncaughtException', (reason) => {
  log(reason);

  throw reason;
});

/* await sequelize.authenticate(); */
/* await sequelize.sync(); */

const { BOT_TOKEN, BOT_ADMIN_ID, BOT_WEBHOOK_URL, isDevelopment, SERVER_PORT } =
  configuration;
const bot = new Bot(BOT_TOKEN);

bot.on('message', async (message) => {
  try {
    switch (message.text) {
      case '/start':
        await startCommandHandle(bot, message);
        break;
      case '/popular_films':
        await popularsCommandHandle('films')(bot, message);
        break;
      case '/popular_series':
        await popularsCommandHandle('series')(bot, message);
        break;
      default:
        break;
    }
  } catch (reason) {
    const replyMessage = 'Что-то пошло не так, попробуйте позже';
    const chatInfo = `Command: ${message.text}. Chat Id: ${message.chat.id}`;

    await bot.sendMessage(message.chat.id, replyMessage);
    await bot.sendMessage(BOT_ADMIN_ID, `${String(reason)}${EOL}${chatInfo}`);

    log(reason);
    log(chatInfo);
  }
});

await bot.setMyCommands([
  {
    command: '/popular_films',
    description: 'Популярные фильмы',
  },
  {
    command: '/popular_series',
    description: 'Популярные сериалы',
  },
]);

if (isDevelopment) {
  await bot.startPolling();
} else {
  createServer(bot.processUpdate.bind(bot)).listen(SERVER_PORT);

  await bot.setWebHook(`${BOT_WEBHOOK_URL}/bot`);
}
