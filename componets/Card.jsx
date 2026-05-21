import React from 'react'
import { Link } from 'react-router-dom';


 const Card = ({name ,image, region,population,capital,data}) => {  
  
  
  return (
    <Link to={`./${name}`} state={{ countryData:data}} className="country-card">
      <div className="flag-container">
  <img src={image} alt="flag" />
  </div>
  <div className="country-text">
    <h3 className="country-name">{name.toLowerCase()}</h3>
    <p>
      <b>Population:</b>{population}
    </p>
    <p>
      <b>Region:</b>{region}
    </p>
    <p>
      <b>Capital: </b>{data?.capital}
    </p>
  </div>
</Link>

  )
}

export default Card;