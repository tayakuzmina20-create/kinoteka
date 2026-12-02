import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MoviePage from './pages/MoviePage';
import ActorPage from './pages/ActorPage';
import WatchlistPage from './pages/WatchlistPage';
import './App.css';

export default function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('kinoteka_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [watched, setWatched] = useState(() => {
    const saved = localStorage.getItem('kinoteka_watched');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('kinoteka_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('kinoteka_watched', JSON.stringify(watched));
  }, [watched]);

  function handleAddToWatchlist(movie) {
    if (!watchlist.some((item) => item.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  }

  function handleSaveWatched(movieWithReview) {
    setWatchlist(watchlist.filter((item) => item.id !== movieWithReview.id));

    const exists = watched.some((item) => item.id === movieWithReview.id);
    if (exists) {
      setWatched(
        watched.map((item) => (item.id === movieWithReview.id ? movieWithReview : item))
      );
    } else {
      setWatched([...watched, movieWithReview]);
    }
  }

  function handleRemoveFromLists(movieId) {
    setWatchlist(watchlist.filter((item) => item.id !== movieId));
    setWatched(watched.filter((item) => item.id !== movieId));
  }

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/movie/:id"
              element={
                <MoviePage
                  watchlist={watchlist}
                  watched={watched}
                  onAddToWatchlist={handleAddToWatchlist}
                  onSaveWatched={handleSaveWatched}
                  onRemoveFromLists={handleRemoveFromLists}
                />
              }
            />
            <Route path="/actor/:id" element={<ActorPage />} />
            <Route
              path="/my-lists"
              element={
                <WatchlistPage
                  watchlist={watchlist}
                  watched={watched}
                  onRemoveFromLists={handleRemoveFromLists}
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
