export default function Pagination({ page, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;
  
    const maxPages = Math.min(totalPages, 500); // Обмеження TMDB API
  
    return (
      <div className="pagination">
        <button
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="btn"
        >
          ← Назад
        </button>
        <span>
          Сторінка <strong>{page}</strong> з {maxPages}
        </span>
        <button
          disabled={page >= maxPages}
          onClick={() => onPageChange(page + 1)}
          className="btn"
        >
          Вперед →
        </button>
      </div>
    );
  }
  