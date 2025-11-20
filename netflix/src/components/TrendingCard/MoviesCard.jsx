// import axios from "../../utils/axios";
// import React, { useEffect, useState } from "react";
import "./MoviesCard.css";
import Movies from "../Cards/Movies";

function MoviesCard(props) {
  return (
    <div style={{ backgroundColor: "black" }}>
  <div className="card-main-div">

    {/* TITLE — outside the scrollable area */}
    <Movies title={props.title} url={props.url} />
  </div>
</div>
  );
}

export default MoviesCard;
