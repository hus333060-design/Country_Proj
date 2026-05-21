import React from 'react'

const Serach = ({text,setText}) => {

function takeValue(e){
  setText(e.target.value)
}
  return (
  <div className="serach-container">
    <i className="fa-solid fa-magnifying-glass"></i>
    <input onChange={takeValue} className="seraching" type="text" placeholder="serach for a country.." value={text}/>
   </div>
  )
}

export default Serach