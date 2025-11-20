import React, { useEffect } from 'react'
import axios from "../../utils/axios";
import { useState } from 'react'

function Movies(props) {
      const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get(props.url,{params:{with_genres: props.genere?props.genere:null }}).then((res) => {
      setMovies(res.data.results);
    });
  }, [props.url,props.genere]);
  return (
    <div>
       <h2 className="title">{props.title}</h2>

    {/* SCROLLABLE CAROUSEL */}
    <div className="outer-container">
      <div className="centered-carousel">
        <div className="carousel-track">
          {movies.slice(0, 8).map((movie) => (
            <img
              key={movie.id}
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              className="carousel-image"
            />
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}

export default Movies



