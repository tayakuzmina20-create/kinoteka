import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/tmdbApi';

export default function WatchlistPage({ watchlist, watched, onRemoveFromLists }) {
  const [activeTab, setActiveTab] = useState('watchlist');

  return (
    <div className="container">
      <h1>Мої списки фільмів</h1>

      <div className="tabs">
        <button
          className={`btn ${activeTab === 'watchlist' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('watchlist')}
        >
          Хочу переглянути ({watchlist.length})
        </button>
        <button
          className={`btn ${activeTab === 'watched' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('watched')}
        >
          Переглянуто ({watched.length})
        </button>
      </div>

      {activeTab === 'watchlist' && (
        <>
          {watchlist.length === 0 ? (
            <div className="status-box">Список «Хочу переглянути» поки порожній.</div>
          ) : (
            <div className="saved-list">
              {watchlist.map((movie) => (
                <div key={movie.id} className="saved-item">
                  <img
                    src={
                      movie.poster_path
                        ? `${IMAGE_BASE_URL}${movie.poster_path}`
                        : 'https://placeholder.com'
                    }
                    alt={movie.title}
                  />
                  <div className="saved-item-info">
                    <Link to={`/movie/${movie.id}`}>
                      <h3>{movie.title}</h3>
                    </Link>
                    <p>Рік: {movie.release_date?.slice(0, 4) || '—'}</p>
                    <button onClick={() => onRemoveFromLists(movie.id)} className="btn btn-danger">
                      Видалити зі списку
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'watched' && (
        <>
          {watched.length === 0 ? (
            <div className="status-box">Ви ще не додали жодного переглянутого фільму.</div>
          ) : (
            <div className="saved-list">
              {watched.map((movie) => (
                <div key={movie.id} className="saved-item">
                  <img
                    src={
                      movie.poster_path
                        ? `${IMAGE_BASE_URL}${movie.poster_path}`
                        : 'https://placeholder.com'
                    }
                    alt={movie.title}
                  />
                  <div className="saved-item-info">
                    <Link to={`/movie/${movie.id}`}>
                      <h3>{movie.title}</h3>
                    </Link>
                    <p><strong>Особиста оцінка:</strong> ⭐ {movie.userRating} / 10</p>
                    <p><strong>Рецензія:</strong> {movie.userReview}</p>
                    <button onClick={() => onRemoveFromLists(movie.id)} className="btn btn-danger">
                      Видалити зі списку
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
