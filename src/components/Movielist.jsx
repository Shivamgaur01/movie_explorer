import React from 'react'
import Moviecard from './Moviecard'
import styles from './Movielist.module.css'

const Movielist = ({ movies }) => {
    if (movies.length === 0) {
        return <h2 className={styles.ifcolor}>No movies found</h2>
    }
    return (
        <div className={styles.moviepack}>
            {
                movies.map((movie, index) => {
                   return <Moviecard key={movie.imdbID} movie = {movie} />
                })
            }
        </div>
    )
}

export default Movielist
