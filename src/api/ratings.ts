import { JSDOM } from 'jsdom';
import { configuration } from '../common/configuration.js';
import { type Brand } from '../utility/brand.js';
import { type ObjectWithData } from '../utility/object-with-data.js';

const { RATINGS_URL } = configuration;

type XmlRatings = Brand<string, 'XmlRatings'>;
type Rating = {
  numberOfVotes: number;
  rating: number;
};
export type Ratings = {
  kpRating: Rating;
  imdbRating: Rating;
};

async function getXMLRatings(
  kpId: number,
): Promise<ObjectWithData<XmlRatings>> {
  const response = await fetch(RATINGS_URL.replace('{}', String(kpId)));

  if (!response.ok) {
    return {
      data: null,
      status: response.status,
    };
  }

  return {
    data: (await response.text()) as XmlRatings,
  };
}

function parseXMLRatings(xmlRatings: XmlRatings): Ratings {
  const dom = new JSDOM();
  const parser = new dom.window.DOMParser();
  const xmlDocument = parser.parseFromString(xmlRatings, 'text/xml');

  const $kpRating = xmlDocument.querySelector('kp_rating');
  const kpRating: Rating =
    $kpRating === null
      ? {
          numberOfVotes: 0,
          rating: 0,
        }
      : {
          numberOfVotes: Number($kpRating.getAttribute('num_vote')),
          rating: Number($kpRating.textContent),
        };

  const $imdbRating = xmlDocument.querySelector('imdb_rating');
  const imdbRating: Rating =
    $imdbRating === null
      ? {
          numberOfVotes: 0,
          rating: 0,
        }
      : {
          numberOfVotes: Number($imdbRating.getAttribute('num_vote')),
          rating: Number($imdbRating.textContent),
        };

  return {
    kpRating,
    imdbRating,
  };
}

export async function getRatings(
  kpId: number,
): Promise<ObjectWithData<Ratings>> {
  const xmlRatings = await getXMLRatings(kpId);

  if (xmlRatings.data === null) {
    return {
      data: null,
      status: xmlRatings.status,
    };
  }

  return {
    data: parseXMLRatings(xmlRatings.data),
  };
}
