import React from 'react'

export default function CardsShimmer() {
  return (
    <div className='countries-container'>
      {
        Array.from({ length: 10 }, (_, i) => {
          return (
            <div key={i} className="country-card shimmer-card"></div>
          )
        })
      }
    </div>
  )
}