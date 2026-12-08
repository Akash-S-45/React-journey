import React, { useState } from 'react'

const CountApp = () => {

    // let c = 0

    let [count,setCount] = useState(0)

    // let [sample, setSample] = useState(()=>{ return returnStatement()})

    // function returnStatement(){
    //     return 100
    // }

    function handleIncrease(){ 
        //setCount(count-1)
        setCount((prevCount)=> prevCount+1)
        setCount((prevCount)=> prevCount+1)
        setCount((prevCount)=> prevCount+1)
        // c += 1
        // console.log(c);
        
    }

    function handleDecrease(){
        //setCount(count-1)
        setCount((prevCount)=> prevCount-1)
        setCount((prevCount)=> prevCount-1)
        setCount((prevCount)=> prevCount-1)
        // c -= 1
        // console.log(c);
    }

  return (
    <div>
        <h1>count application = {count} - {sample}</h1>
        <button onClick={handleIncrease}>INCREASE</button>
        <button onClick={handleDecrease}>DECREASE</button>
        </div>
  )
}

export default CountApp