import React from 'react'
import Serach from "./Serach"
import Fliter from './Fliter'

export default function Selector({text,setText}) {
  return (
    <div className='selectors'>
    <Serach text={text} setText={setText}/>
    <Fliter text={text} setText={setText}/>
    </div>
  )
}

