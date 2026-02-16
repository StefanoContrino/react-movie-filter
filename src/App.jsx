import { useState, useEffect } from 'react'


const films = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
]

function App() {
  const [genre, setGenre] = useState(films)
  const [search, setSearch] = useState("")

  useEffect(() => {
    const risultato = films.filter(film => film.genre.toLowerCase().includes(search))
    setGenre(risultato)
  }, [search])

  return (
    <>
      <input type="text" placeholder='Search for genre' value={search} onChange={e => setSearch(e.target.value)} />
      <ul>
        {genre.map((film, i) => {

          return <li key={i}>{film.title} - {film.genre}</li>

        })}
      </ul>

    </>
  )
}

export default App
