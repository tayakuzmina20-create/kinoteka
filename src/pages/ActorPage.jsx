import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getActorDetails, IMAGE_BASE_URL } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ActorPage() {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getActorDetails(id)
      .then((data) => setActor(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><Loader /></div>;
  if (error) return <div className="container"><ErrorMessage message={error} /></div>;
  if (!actor) return <div className="container"><div className="status-box">Актора не знайдено.</div></div>;

  const photoUrl = actor.profile_path
    ? `${IMAGE_BASE_URL}${actor.profile_path}`
    : 'https://placeholder.com';

  const filmography = [...(actor.movie_credits?.cast || [])]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 12);

  return (
    <div className="container">
      <div className="details-layout">
        <img src={photoUrl} alt={actor.name} className="details-poster" />
        <div className="details-info">
          <h1>{actor.name}</h1>
          <p className="subtitle">
            Дата народження: {actor.birthday || '—'} | Місце: {actor.place_of_birth || '—'}
          </p>
          <h3>Біографія</h3>
          <p>{actor.biography || 'Біографія українською мовою відсутня.'}</p>
        </div>
      </div>

      <h2 className="section-title">Фільмографія</h2>
      {filmography.length === 0 ? (
        <div className="status-box">Фільми за участю актора не знайдено.</div>
      ) : (
        <div className="movies-grid">
          {filmography.map((movie) => (
            <MovieCard key={`${movie.id}-${movie.credit_id}`} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
