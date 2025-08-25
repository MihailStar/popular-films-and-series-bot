import createError from 'http-errors';
import { status } from 'http-status';
import { configuration } from '../common/configuration.js';

const { POPULARS_API_URL } = configuration;

type PopularFromApi = {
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

type PopularsFromApiResponse = {
  data: PopularFromApi[];
};

export type Popular = Omit<PopularFromApi, 'id' | 'type'> & {
  kpId: number;
  type: 'films' | 'series';
};

type PopularsResponse = {
  data: Popular[];
};

/**
 * Выполняет запрос с таймаутом
 * @throws {createError.HttpError}
 */
async function fetchWithTimeout(
  input: string | URL | globalThis.Request,
  init: RequestInit = {},
  timeout: number = 5000,
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort(createError(status.GATEWAY_TIMEOUT));
  }, timeout);

  if (init.signal) {
    init.signal.addEventListener(
      'abort',
      () => {
        controller.abort(init.signal?.reason);
      },
      { once: true },
    );
  }

  try {
    const response = await fetch(input, { ...init, signal: controller.signal });

    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Преобразует список популярных фильмов и/или сериалов из формата API в формат приложения
 */
function convertPopularsFromApiToPopulars(
  popularsFromApi: PopularFromApi[],
): Popular[] {
  /** `PopularFromApi['type']` в `Popular['type']` */
  const typeMapping: Record<PopularFromApi['type'], Popular['type']> = {
    Film: 'films',
    Series: 'series',
  };
  const populars = popularsFromApi.map(({ id, type, ...rest }) => ({
    kpId: id,
    type: typeMapping[type],
    ...rest,
  }));

  return populars;
}

/**
 * Получает список популярных фильмов и/или сериалов из API
 * @throws {createError.HttpError}
 */
export async function getPopulars(
  type?: Popular['type'],
): Promise<PopularsResponse> {
  const queryParameters = new URLSearchParams(type ? { type } : {});
  const response = await fetchWithTimeout(
    `${POPULARS_API_URL}?${queryParameters.toString()}`,
  );

  if (!response.ok) {
    throw createError(response.status);
  }

  const { data: popularsFromApi } =
    (await response.json()) as PopularsFromApiResponse;
  const populars = convertPopularsFromApiToPopulars(popularsFromApi);

  return {
    data: populars,
  };
}
