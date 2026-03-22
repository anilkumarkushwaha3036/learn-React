import React from 'react'

function Card(props){
    
  return (
    <div className='parent'>
    <div className='card'>
        <h1 className='bg-amber-100'>{props.user}</h1>
        <p>I am {props.user} and my age is {props.age} years old.</p>
    </div>
    </div>
  )
}

export default Card;

