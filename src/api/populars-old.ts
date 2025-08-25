import { configuration } from '../common/configuration.js';
import { type ObjectWithData } from '../utility/object-with-data.js';

const { POPULARS_URL } = configuration;

/** v1 */
type ApiPopular = {
  id: string;
  title: string | null;
  alternativeTitle: string | null;
  type: 'Film' | 'Series';
  year: number | null;
  rating: number | null;
  posterUrl: string | null;
  countries: string[] | null;
  genres: string[] | null;
};
export type Popular = Omit<ApiPopular, 'id'> & {
  kpId: number;
};
export type Movie = 'films' | 'series';

export async function getPopulars(
  type: Movie,
): Promise<ObjectWithData<Popular[]>> {
  const response = await fetch(
    POPULARS_URL.replace('{}', type === 'films' ? 'film' : 'series'),
  );

  if (!response.ok) {
    return {
      data: null,
      status: response.status,
    };
  }

  return {
    data: ((await response.json()) as ApiPopular[]).map(
      ({ id, ...apiPopularWithoutId }) => ({
        kpId: Number(id),
        ...apiPopularWithoutId,
      }),
    ),
  };
}
