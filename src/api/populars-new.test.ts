import { strictEqual } from 'node:assert';
import { getPopulars, type Popular } from './populars-new.js';

(
  [
    { populars: await getPopulars(), expectedTypes: ['films', 'series'] },
    { populars: await getPopulars('films'), expectedTypes: ['films'] },
    { populars: await getPopulars('series'), expectedTypes: ['series'] },
  ] satisfies {
    populars: Awaited<ReturnType<typeof getPopulars>>;
    expectedTypes: Popular['type'][];
  }[]
).forEach(({ populars, expectedTypes }) => {
  strictEqual('data' in populars, true);
  strictEqual(Array.isArray(populars.data), true);
  strictEqual(populars.data.length > 0, true);

  populars.data.forEach((popular) => {
    // kpId
    strictEqual('kpId' in popular, true);
    strictEqual(typeof popular.kpId, 'number');

    // type
    strictEqual('type' in popular, true);
    strictEqual(
      expectedTypes
        .map((expectedType) => expectedType === popular.type)
        .some((result) => result),
      true,
    );

    // title
    strictEqual('title' in popular, true);
    strictEqual(typeof popular.title, 'object');

    strictEqual('russian' in popular.title, true);
    strictEqual(
      [
        typeof popular.title.russian === 'string',
        popular.title.russian === null,
      ].some((result) => result),
      true,
    );

    strictEqual('original' in popular.title, true);
    strictEqual(
      [
        typeof popular.title.original === 'string',
        popular.title.original === null,
      ].some((result) => result),
      true,
    );

    // posterUrl
    strictEqual('posterUrl' in popular, true);
    strictEqual(
      [typeof popular.posterUrl === 'string', popular.posterUrl === null].some(
        (result) => result,
      ),
      true,
    );

    // year
    strictEqual('year' in popular, true);
    strictEqual(
      [typeof popular.year === 'number', popular.year === null].some(
        (result) => result,
      ),
      true,
    );

    // rating
    strictEqual('rating' in popular, true);
    strictEqual(typeof popular.rating, 'object');

    strictEqual('kinopoisk' in popular.rating, true);
    strictEqual(typeof popular.rating.kinopoisk, 'object');

    strictEqual(
      [
        typeof popular.rating.kinopoisk.value === 'number',
        popular.rating.kinopoisk.value === null,
      ].some((result) => result),
      true,
    );
    strictEqual(
      [
        typeof popular.rating.kinopoisk.count === 'number',
        popular.rating.kinopoisk.count === null,
      ].some((result) => result),
      true,
    );

    strictEqual('imdb' in popular.rating, true);
    strictEqual(typeof popular.rating.imdb, 'object');

    strictEqual(
      [
        typeof popular.rating.imdb.value === 'number',
        popular.rating.imdb.value === null,
      ].some((result) => result),
      true,
    );
    strictEqual(
      [
        typeof popular.rating.imdb.count === 'number',
        popular.rating.imdb.count === null,
      ].some((result) => result),
      true,
    );

    // countries
    strictEqual('countries' in popular, true);
    strictEqual(Array.isArray(popular.countries), true);

    popular.countries.forEach((country) => {
      strictEqual('id' in country, true);
      strictEqual(typeof country.id, 'number');

      strictEqual('name' in country, true);
      strictEqual(typeof country.name, 'string');

      strictEqual('position' in country, true);
      strictEqual(typeof country.position, 'number');
    });

    // genres
    strictEqual('genres' in popular, true);
    strictEqual(Array.isArray(popular.genres), true);

    popular.genres.forEach((genre) => {
      strictEqual('id' in genre, true);
      strictEqual(typeof genre.id, 'number');

      strictEqual('name' in genre, true);
      strictEqual(typeof genre.name, 'string');

      strictEqual('slug' in genre, true);
      strictEqual(
        [typeof genre.slug === 'string', genre.slug === null].some(
          (result) => result,
        ),
        true,
      );

      strictEqual('position' in genre, true);
      strictEqual(typeof genre.position, 'number');
    });
  });
});
