import { strictEqual } from 'node:assert';
import { getPopulars } from './populars-old.js';

[await getPopulars('films'), await getPopulars('series')].forEach(
  (populars) => {
    strictEqual('status' in populars, false);

    strictEqual('data' in populars, true);
    strictEqual(Array.isArray(populars.data), true);

    const [popular] = populars.data!;

    strictEqual(Object.is(popular, undefined), false);

    strictEqual('kpId' in popular, true);
    strictEqual(typeof popular.kpId, 'number');

    strictEqual('title' in popular, true);
    strictEqual(
      [typeof popular.title === 'string', popular.title === null].some(
        (result) => result,
      ),
      true,
    );

    strictEqual('alternativeTitle' in popular, true);
    strictEqual(
      [
        typeof popular.alternativeTitle === 'string',
        popular.alternativeTitle === null,
      ].some((result) => result),
      true,
    );

    strictEqual('type' in popular, true);
    strictEqual(
      [popular.type === 'Film', popular.type === 'Series'].some(
        (result) => result,
      ),
      true,
    );

    strictEqual('year' in popular, true);
    strictEqual(
      [typeof popular.year === 'number', popular.year === null].some(
        (result) => result,
      ),
      true,
    );

    strictEqual('rating' in popular, true);
    strictEqual(
      [typeof popular.rating === 'number', popular.rating === null].some(
        (result) => result,
      ),
      true,
    );

    strictEqual('posterUrl' in popular, true);
    strictEqual(
      [typeof popular.posterUrl === 'string', popular.posterUrl === null].some(
        (result) => result,
      ),
      true,
    );

    strictEqual('countries' in popular, true);
    strictEqual(
      [
        Array.isArray(popular.countries) &&
          popular.countries
            .map((country) => typeof country === 'string')
            .every((result) => result),
        popular.countries === null,
      ].some((result) => result),
      true,
    );

    strictEqual('genres' in popular, true);
    strictEqual(
      [
        Array.isArray(popular.genres) &&
          popular.genres
            .map((genre) => typeof genre === 'string')
            .every((result) => result),
        popular.genres === null,
      ].some((result) => result),
      true,
    );
  },
);
