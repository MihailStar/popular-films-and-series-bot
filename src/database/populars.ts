import { DataTypes, type ModelDefined } from 'sequelize';
import { type Movie, type Popular } from '../api/populars.js';
import { isCurrentUTCDay } from '../utility/is-current-utc-day.js';
import { sequelize } from './sequelize.js';

type PopularAttributes = {
  id: number;
  type: Movie;
  data: Popular[] | null;
  createdAt: Date;
  updatedAt: Date;
};
type PopularCreationAttributes = Pick<PopularAttributes, 'type' | 'data'>;

const PopularModel: ModelDefined<PopularAttributes, PopularCreationAttributes> =
  sequelize.define(
    'Popular',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      type: {
        type: DataTypes.ENUM<Movie>('films', 'series'),
        allowNull: false,
      },
      data: {
        type: DataTypes.JSONB,
      },
    },
    {
      tableName: 'populars',
    },
  );

export async function getPopulars(type: Movie): Promise<PopularAttributes> {
  const [popularModel] = await PopularModel.findOrCreate({
    where: { type },
    defaults: { type, data: null },
  });
  const popularAttributes = popularModel.get({ plain: true });

  if (!isCurrentUTCDay(popularModel.getDataValue('updatedAt'))) {
    return { ...popularAttributes, data: null };
  }

  return popularAttributes;
}

export async function setPopulars(
  type: Movie,
  data: Popular[] | null,
): Promise<void> {
  const [popularModel] = await PopularModel.findOrCreate({
    where: { type },
    defaults: { type, data: null },
  });

  popularModel.setDataValue('data', null);
  popularModel.setDataValue('data', data);
  await popularModel.save({ validate: false });
}
