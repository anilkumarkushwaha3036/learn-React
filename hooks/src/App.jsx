import React from 'react'
import { useState } from 'react';

const App = () => {
  const [a, seta] = useState(0)

  return (
    <div>
      <h1>Value of a is {a}</h1>
      <br />
      <button onClick={() => seta(a + 1)}>Increase</button>
      <button onClick={() => seta(a - 1)}>Decrease</button>
      <button onClick={() => seta(0 / a)}>Reset</button>
    </div>
  )
}

export default App