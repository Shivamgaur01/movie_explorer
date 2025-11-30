import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Moviecard.module.css'

const Moviecard = ({ movie }) => {
  return (
    <div className={styles.moviecard}>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <Link className={styles.link} to= {`/movie/${movie.imdbID}`}>Details</Link>

    </div>
  )
}

export default Moviecard
