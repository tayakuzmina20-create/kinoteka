import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, IMAGE_BASE_URL } from '../services/tmdbApi';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ReviewForm from '../components/ReviewForm';

export default function MoviePage({ watchlist, watched, onAddToWatchlist, onSaveWatched, onRemoveFromLists }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getMovieDetails(id)
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><Loader /></div>;
  if (error) return <div className="container"><ErrorMessage message={error} /></div>;
  if (!movie) return <div className="container"><div className="status-box">Фільм не знайдено.</div></div>;

  const isInWatchlist = watchlist.some((item) => item.id === movie.id);
  const watchedItem = watched.find((item) => item.id === movie.id);
  const cast = movie.credits?.cast?.slice(0, 10) || [];

  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://placeholder.com';

  function handleSaveReview({ rating, review }) {
    onSaveWatched({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      userRating: rating,
      userReview: review,
    });
    setShowForm(false);
  }

  return (
    <div className="container">
      <div className="details-layout">
        <img src={posterUrl} alt={movie.title} className="details-poster" />

        <div className="details-info">
          <h1>{movie.title}</h1>
          <p className="subtitle">
            Дата релізу: {movie.release_date || '—'} | Тривалість: {movie.runtime ? `${movie.runtime} хв` : '—'} | Рейтинг TMDB: ⭐ {movie.vote_average?.toFixed(1)}
          </p>

          <div className="genres-tags">
            {movie.genres?.map((g) => (
              <span key={g.id} className="tag">{g.name}</span>
            ))}
          </div>

          <h3>Опис</h3>
          <p>{movie.overview || 'Опис українською мовою відсутній.'}</p>

          <div className="list-actions">
            {!isInWatchlist && !watchedItem && (
              <button
                onClick={() =>
                  onAddToWatchlist({
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    release_date: movie.release_date,
                    vote_average: movie.vote_average,
                  })
                }
                className="btn"
              >
                + Хочу переглянути
              </button>
            )}

            {isInWatchlist && (
              <button onClick={() => onRemoveFromLists(movie.id)} className="btn btn-danger">
                ✓ У списку «Хочу переглянути» (Видалити)
              </button>
            )}

            <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
              {watchedItem ? 'Редагувати оцінку / рецензію' : '✓ Позначити як «Переглянуто»'}
            </button>
          </div>

          {watchedItem && (
            <div className="user-review-box">
              <p><strong>Ваша оцінка:</strong> {watchedItem.userRating} / 10</p>
              <p><strong>Ваша рецензія:</strong> {watchedItem.userReview}</p>
            </div>
          )}

          {showForm && (
            <ReviewForm
              initialRating={watchedItem?.userRating || 8}
              initialReview={watchedItem?.userReview || ''}
              onSave={handleSaveReview}
            />
          )}
        </div>
      </div>

      <h2 className="section-title">Акторський склад</h2>
      {cast.length === 0 ? (
        <p>Інформація про акторів відсутня.</p>
      ) : (
        <div className="cast-grid">
          {cast.map((actor) => (
            <Link to={`/actor/${actor.id}`} key={actor.id} className="cast-card">
              <img
                src={
                  actor.profile_path
                    ? `${IMAGE_BASE_URL}${actor.profile_path}`
                    : 'https://placeholder.com'
                }
                alt={actor.name}
              />
              <div className="cast-info">
                <strong>{actor.name}</strong>
                <span>{actor.character}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
