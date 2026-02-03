import React, { useEffect, useState } from 'react'

function CounterLocalStorage() {

    const [count, setCount] = useState(()=>{
        const c = localStorage.getItem("count");
        return c ? Number(c) : 0 ;
        
    });


    const [num, setNum] = useState(1);

    useEffect(()=> {
        localStorage.setItem("count",count);
    },[count]);

  return (
    <>
        <div><h3>Counter - {count} </h3><input type='number' min="1" onChange={(e)=> { const value = Number(e.target.value); if(value >= 1) setNum(value) } } value={num}></input></div>
        <button onClick={() => setCount(prev => prev + num )} >Increment</button>
        <button onClick={() => setCount(prev => prev === 0 ? 0 : prev - num )} >Decrement</button>
        <button onClick={() => setCount(0)} >Reset</button>
    
    </>
  )
}

export default CounterLocalStorage