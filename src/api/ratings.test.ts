import { notStrictEqual, strictEqual } from 'node:assert';
import { isObject } from '../utility/is-object.js';
import { getRatings } from './ratings.js';

const ratings = await getRatings(4374);

strictEqual('status' in ratings, false);

strictEqual('data' in ratings, true);
strictEqual(isObject(ratings.data), true);

const { kpRating, imdbRating } = ratings.data!;

[kpRating, imdbRating].forEach((rating) => {
  strictEqual(Object.is(rating, undefined), false);

  strictEqual('numberOfVotes' in rating, true);
  strictEqual(typeof rating.numberOfVotes, 'number');
  notStrictEqual(rating.numberOfVotes, 0);

  strictEqual('rating' in rating, true);
  strictEqual(typeof rating.rating, 'number');
  notStrictEqual(rating.rating, 0);
});

process.stdout.write('\x1b[32m✔\x1b[0m getRatings');
