import { useState } from 'react';

export default function ReviewForm({ initialRating = 8, initialReview = '', onSave }) {
  const [rating, setRating] = useState(initialRating);
  const [review, setReview] = useState(initialReview);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 10) {
      setError('Оцінка має бути числом від 1 до 10.');
      return;
    }

    if (review.trim().length < 10) {
      setError('Рецензія повинна містити щонайменше 10 символів.');
      return;
    }

    setError('');
    onSave({ rating: numRating, review: review.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h4>Ваша оцінка та рецензія</h4>

      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label>Оцінка (від 1 до 10):</label>
        <input
          type="number"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="input"
        />
      </div>

      <div className="form-group">
        <label>Текст рецензії:</label>
        <textarea
          rows="3"
          placeholder="Напишіть ваші враження від фільму (мінімум 10 символів)..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="input"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Зберегти в «Переглянуто»
      </button>
    </form>
  );
}
