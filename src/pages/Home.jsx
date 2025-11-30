import React, { useEffect, useRef, useState } from 'react'
import Movielist from '../components/Movielist'
import styles from './Home.module.css'

const Home = () => {

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef()

  const fetchMovies = async (query) => {
    setLoading(true)
    const res = await fetch(`http://www.omdbapi.com/?apikey=14ead7b5&s=${query}`)
    const data = await res.json()
    console.log(data)
    setMovies(data.Search || [])
    setLoading(false)
  }

  function handlesearch(e) {
    e.preventDefault();
    const query = inputRef.current.value.trim()
    if (query) {
      fetchMovies(query)
    }
  }

  useEffect(() => {
    fetchMovies("game")
  }, [])


  return (
    <div>
      <form className={styles.formstyle} onSubmit={handlesearch}>
        <input className={styles.searchinput} ref={inputRef} placeholder='Search movie name' />
        <button type='submit'>Search Movie🎥</button>
      </form>
      {
        loading ? <h2 style={{color: 'white'}}>Loading movies.....</h2> : <Movielist movies={movies} />
      }

    </div>
  )
}

export default Home
