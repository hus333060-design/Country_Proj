import React from 'react'
import { useRouteError } from 'react-router-dom';

export default function Error() {
      const error = useRouteError();
      
  return (
    <div  style={{ color: "red", textAlign:"center" }}>
        {error.data}
    </div>
  )
}
