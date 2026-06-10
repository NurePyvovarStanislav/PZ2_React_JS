import { useState } from 'react'
import './App.css'

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'Andor',
      genre: 'Наукова фантастика',
      rating: 10,
      review:
        'Серіал про формування спротиву, революцію та боротьбу проти імперської системи.',
    },
    {
      id: 2,
      title: 'Interstellar',
      genre: 'Фантастика',
      rating: 9,
      review:
        'Фільм про космос, час, людські рішення та відповідальність перед близькими.',
    },
  ])

  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [rating, setRating] = useState('')
  const [review, setReview] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim() || !genre.trim() || !rating || !review.trim()) {
      alert('Заповніть усі поля')
      return
    }

    const newMovie = {
      id: Date.now(),
      title,
      genre,
      rating,
      review,
    }

    setMovies([...movies, newMovie])

    setTitle('')
    setGenre('')
    setRating('')
    setReview('')
  }

  function deleteMovie(id) {
    const filteredMovies = movies.filter((movie) => movie.id !== id)
    setMovies(filteredMovies)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Відстеження фільмів</h1>
        <p>
          Веб-додаток для додавання фільмів, збереження жанру, оцінки та
          короткої рецензії.
        </p>
      </header>

      <section className="form-section">
        <h2>Додати новий фільм</h2>

        <form className="movie-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Назва фільму"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <input
            type="text"
            placeholder="Жанр"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          />

          <input
            type="number"
            placeholder="Оцінка від 1 до 10"
            min="1"
            max="10"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
          />

          <textarea
            placeholder="Рецензія"
            value={review}
            onChange={(event) => setReview(event.target.value)}
          />

          <button type="submit">Додати фільм</button>
        </form>
      </section>

      <section className="movies-section">
        <h2>Список фільмів</h2>

        {movies.length === 0 ? (
          <p className="empty-message">Список фільмів порожній.</p>
        ) : (
          <div className="movies-list">
            {movies.map((movie) => (
              <div className="movie-card" key={movie.id}>
                <div className="movie-card-header">
                  <h3>{movie.title}</h3>
                  <span>{movie.rating}/10</span>
                </div>

                <p>
                  <strong>Жанр:</strong> {movie.genre}
                </p>

                <p>
                  <strong>Рецензія:</strong> {movie.review}
                </p>

                <button
                  className="delete-button"
                  onClick={() => deleteMovie(movie.id)}
                >
                  Видалити
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default App