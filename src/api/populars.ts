import { configuration } from '../common/configuration.js';
import { type ObjectWithData } from '../utility/object-with-data.js';

const { POPULARS_URL } = configuration;

/** v2 */
type ApiPopular = {
  id: number;
  type: 'Film' | 'Series';
  title: {
    russian: string | null;
    original: string | null;
  };
  posterUrl: string | null;
  year: number | null;
  rating: {
    kinopoisk: {
      value: number | null;
      count: number | null;
    };
    imdb: {
      value: number | null;
      count: number | null;
    };
  };
  countries: {
    id: number;
    name: string;
    position: number;
  }[];
  genres: {
    id: number;
    name: string;
    slug: string | null;
    position: number;
  }[];
};

export type Popular = Omit<ApiPopular, 'id'> & {
  kpId: number;
};
export type Movie = 'films' | 'series';

export async function getPopulars(
  type: Movie,
): Promise<ObjectWithData<Popular[]>> {
  const response = await fetch(POPULARS_URL.replace('{}', type));

  if (!response.ok) {
    return {
      data: null,
      status: response.status,
    };
  }

  return {
    data: ((await response.json()) as { data: ApiPopular[] }).data.map(
      ({ id, ...apiPopularWithoutId }) => ({
        kpId: id,
        ...apiPopularWithoutId,
      }),
    ),
  };
}
