import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import styles from './Moviedetail.module.css'

const Moviedetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [movieDetail, setMovieDetail] = useState(null)

  useEffect(() => {
    async function getdetail() {
      const resp = await fetch(`http://www.omdbapi.com/?apikey=14ead7b5&i=${id}`)
      const data = await resp.json()

      setMovieDetail(data)
      
    }
    getdetail()
  }, [id])

  console.log(movieDetail)
  if (!movieDetail) return <h2 className={styles.condif}>Data loading....</h2>

  return (
    <div className={styles.details}>
      <h1>{movieDetail.Title}</h1>
      <img src={movieDetail.Poster} alt={movieDetail.Title} />
      <h2><mark>Cast:-</mark> {movieDetail.Actors}</h2>
      <h2><mark> Awards:-</mark> {movieDetail.Awards}</h2>
      <h2><mark> Genre:-</mark> {movieDetail.Genre}</h2>
      <h2><mark> Language:-</mark> {movieDetail.Language}</h2>
      <h2><mark> Released Data:-</mark> {movieDetail.Released}</h2>
      <h2><mark>IMDB Rating:-</mark> {movieDetail.imdbRating}</h2>

      <button onClick={()=>{navigate('/home')}}>Back</button>
      
    </div>
  )
}

export default Moviedetail
