import { useState, useEffect } from 'react';
import { getMovies, getGenres } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data.genres || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getMovies({
      page,
      query,
      genre: selectedGenre,
      year: selectedYear,
    })
      .then((data) => {
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page, query, selectedGenre, selectedYear]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    setSelectedGenre(''); 
    setPage(1);
    setQuery(searchInput);
  }

  function handleResetFilters() {
    setSearchInput('');
    setQuery('');
    setSelectedGenre('');
    setSelectedYear('');
    setPage(1);
  }

  return (
    <div className="container">
      <h1>Каталог фільмів</h1>

      <div className="filters-panel">
        <form onSubmit={handleSearchSubmit} className="search-form">
          <input
            type="text"
            placeholder="Пошук фільму за назвою..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn btn-primary">
            Знайти
          </button>
        </form>

        <div className="filters-row">
          <select
            value={selectedGenre}
            disabled={query.trim() !== ''}
            onChange={(e) => {
              setSelectedGenre(e.target.value);
              setPage(1);
            }}
            className="input"
          >
            <option value="">Усі жанри</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Рік випуску (напр. 2023)"
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setPage(1);
            }}
            className="input"
          />

          <button type="button" onClick={handleResetFilters} className="btn">
            Скинути фільтри
          </button>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && movies.length === 0 && (
        <div className="status-box">За вашим запитом фільмів не знайдено.</div>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
