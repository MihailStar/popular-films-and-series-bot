import type Bot from 'node-telegram-bot-api';
import { EOL } from 'node:os';
import {
  getPopulars as getPopularsFromApi,
  type Movie,
  type Popular,
} from '../api/populars.js';
import { incrementRequests } from '../database/chats.js';
import {
  getPopulars as getPopularsFromDatabase,
  setPopulars as setPopularsToDatabase,
} from '../database/populars.js';
import { type AbstractHandler } from './abstract-handler.js';

function toString(data: Popular[]): string {
  return data
    .map((popular, index) => {
      const number = index + 1;
      const title =
        popular.title.russian === null ? '' : ` ${popular.title.russian}`;
      const year = popular.year === null ? '' : ` (${popular.year})`;
      const rating =
        popular.rating.kinopoisk.value === null
          ? ''
          : ` ${popular.rating.kinopoisk.value.toFixed(2)}`;
      const kpLink = ` [...](https://www.kinopoisk.ru/${
        popular.type === 'Film' ? 'film' : 'series'
      }/${popular.kpId}/)`;

      return `${number}${title}${year}${rating}${kpLink}`;
    })
    .filter(Boolean)
    .join(EOL);
}

/** @throws {Error} */
export const popularsCommandHandle = (type: Movie): AbstractHandler =>
  async function popularMoviesCommandHandle(
    bot: Bot,
    message: Bot.Message,
  ): Promise<void> {
    const placeholderMessage = await bot.sendMessage(
      message.chat.id,
      'Загружаем...',
    );
    const popularsFromDatabase = await getPopularsFromDatabase(type);
    let populars: { data: Popular[]; from: 'api' | 'database' };

    if (popularsFromDatabase.data === null) {
      const popularsFromApi = await getPopularsFromApi(type);

      if (popularsFromApi.data === null) {
        const apiError = new Error(
          `Data is not object. ${JSON.stringify(popularsFromApi)}`,
        );
        apiError.name = 'ApiError';
        throw apiError;
      }

      populars = { data: popularsFromApi.data, from: 'api' };

      await setPopularsToDatabase(type, popularsFromApi.data);
    } else {
      populars = { data: popularsFromDatabase.data, from: 'database' };
    }

    const replyMessage = `Популярные ${
      type === 'films' ? 'фильмы' : 'сериалы'
    }:${EOL}${toString(populars.data)}${EOL}`;

    await bot.deleteMessage(message.chat.id, placeholderMessage.message_id);
    await bot.sendMessage(message.chat.id, replyMessage, {
      parse_mode: 'Markdown',
      disable_web_page_preview: true,
    });

    await incrementRequests(message.chat.id);
  };
