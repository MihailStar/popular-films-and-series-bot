import { DataTypes, type ModelDefined } from 'sequelize';
import { sequelize } from './sequelize.js';

type ChatAttributes = {
  id: number;
  chatId: number;
  requests: number;
  createdAt: Date;
  updatedAt: Date;
};
type ChatCreationAttributes = Pick<ChatAttributes, 'chatId' | 'requests'>;

const ChatModel: ModelDefined<ChatAttributes, ChatCreationAttributes> =
  sequelize.define(
    'Chat',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      chatId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        unique: true,
      },
      requests: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'chats',
    },
  );

export async function incrementRequests(chatId: number): Promise<void> {
  const [chatModel] = await ChatModel.findOrCreate({
    where: { chatId },
    defaults: { chatId, requests: 0 },
  });

  await chatModel.increment('requests');
}
