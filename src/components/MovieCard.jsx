import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/tmdbApi';

export default function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://placeholder.com';

  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img src={posterUrl} alt={movie.title} className="movie-poster" />
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <div className="movie-meta">
            <span>{year}</span>
            <span>⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : '—'}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
