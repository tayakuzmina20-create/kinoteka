const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

async function fetchFromTMDB(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY);
  url.searchParams.append('language', 'eng-ENG');

  Object.keys(params).forEach((key) => {
    if (params[key] !== '' && params[key] !== null && params[key] !== undefined) {
      url.searchParams.append(key, params[key]);
    }
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Помилка запиту: ${response.status}`);
  }
  return response.json();
}

export function getGenres() {
  return fetchFromTMDB('/genre/movie/list');
}

export function getMovies({ page = 1, query = '', genre = '', year = '' }) {
  if (query.trim() !== '') {
    return fetchFromTMDB('/search/movie', {
      query: query.trim(),
      page,
      primary_release_year: year,
    });
  }

  return fetchFromDBWithFilters(page, genre, year);
}

function fetchFromDBWithFilters(page, genre, year) {
  return fetchFromTMDB('/discover/movie', {
    sort_by: 'popularity.desc',
    page,
    with_genres: genre,
    primary_release_year: year,
  });
}

export function getMovieDetails(movieId) {
  return fetchFromTMDB(`/movie/${movieId}`, {
    append_to_response: 'credits',
  });
}

export function getActorDetails(actorId) {
  return fetchFromTMDB(`/person/${actorId}`, {
    append_to_response: 'movie_credits',
  });
}
