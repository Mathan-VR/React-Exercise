import React, { useState } from 'react'

function Counter() {

    const [count, setCount] = useState(0);
    const [num, setNum] = useState(1);

  return (
    <>
        <div><h3>Counter - {count} </h3><input type='number' onChange={(e)=> setNum(Number(e.target.value))} value={num}></input></div>
        <button onClick={() => setCount(prev => prev + num )} >Increment</button>
        <button onClick={() => setCount(prev => prev === 0 ? 0 : prev - num )} >Decrement</button>
        <button onClick={() => setCount(0)} >Reset</button>
    
    </>
  )
}

export default Counter