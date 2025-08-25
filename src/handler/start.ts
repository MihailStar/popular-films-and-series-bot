import type Bot from 'node-telegram-bot-api';
import { EOL } from 'node:os';
import { incrementRequests } from '../database/chats.js';
import { type AbstractHandler } from './abstract-handler.js';

export const startCommandHandle: AbstractHandler =
  async function startCommandHandle(
    bot: Bot,
    message: Bot.Message,
  ): Promise<void> {
    const myCommands = await bot.getMyCommands();
    const replyMessage = `Команды:${EOL}${myCommands
      .map((myCommand) => {
        const { command, description } = myCommand;

        return `/${command} ${description}`;
      })
      .join(EOL)}`;

    await bot.sendMessage(message.chat.id, replyMessage);

    await incrementRequests(message.chat.id);
  };
