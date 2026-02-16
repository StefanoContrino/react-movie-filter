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
  const [searchGenre, setSearchGenre] = useState("")
  const [searchTitle, setSearchTitle] = useState("")

  useEffect(() => {
    const risultato = films.filter(film => film.genre.toLowerCase().includes(searchGenre))
    setGenre(risultato)
  }, [searchGenre])

  useEffect(() => {
    const risultato = films.filter(film => film.title.toLowerCase().includes(searchTitle))
    setGenre(risultato)
  }, [searchTitle])

  return (
    <>
      <input type="text" placeholder='Search for genre' value={searchGenre} onChange={e => setSearchGenre(e.target.value)} />
      <input type="text" placeholder='Search for title' value={searchTitle} onChange={e => setSearchTitle(e.target.value)} />
      <ul>
        {genre.map((film, i) => {

          return <li key={i}>{film.title} - {film.genre}</li>

        })}
      </ul>

    </>
  )
}

export default App
