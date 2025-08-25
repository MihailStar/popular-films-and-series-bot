import type Bot from 'node-telegram-bot-api';

export type AbstractHandler = (bot: Bot, message: Bot.Message) => Promise<void>;
