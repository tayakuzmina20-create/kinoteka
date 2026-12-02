export default function ErrorMessage({ message }) {
    return (
      <div className="status-box error-box">
        Сталася помилка: {message || 'Не вдалося завантажити дані.'}
      </div>
    );
  }
  