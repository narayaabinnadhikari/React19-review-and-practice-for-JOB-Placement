import React from 'react'
import { useState } from 'react';
const date1 = new Date();

function Greeting() {
  const [friend, setFriend] = useState(["Subash", "Samir"])
  const [movie, setMovie] = useState([{
    title: "John Wick",
    actor: "Keanu Reeves",
    rating: 7
  },
  {title: "Easy Rider",
    actor: "Jack Nicolson",
    rating: 7.5
  }
  ]
)
  function addFriend() {
    setFriend([...friend, "Shirish"])
  }
  function addMovie () {
    setMovie(
    [...movie, {title: "Barbie","actor": "Margot Robbie", rating: 8 }]
    )
    
  }
  return (
    <>
    <section >
      {friend.map((f,i)=> (
        <li key={f[i]}>{f}</li>
      ))}
      <form></form>
      <button onClick={addFriend}>Add Friend</button>
      {movie.map((m)=>( 
        <>
        <h3>{m.title} <a style={{fontSize: '30px', backgroundColor: "gold", color: "forestgreen"  }}>{m.actor}</a></h3>
        </>
      ))}
      <button onClick={addMovie}>Edit Movie</button>
    </section>
    <p>Today is {date1.toDateString()} and the time is {date1.toTimeString()}</p>
    </>
  )
}

export default Greeting