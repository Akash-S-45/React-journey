import React, { useState } from "react";

const CountApp = () => {
  // let c = 0

  let [count, setCount] = useState(0);

  let [data, setData] = useState("error");
  // let [sample, setSample] = useState(()=>{ return returnStatement()})

  // function returnStatement(){
  //     return 100
  // }

  function handleIncrease() {
    // setCount(count+1)
    // setCount(count+1)
    // setCount(count+1)
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
    // c += 1
    // console.log(c);
  }

  // function handleDecrease(){
  //     //setCount(count-1)
  //     setCount((prevCount)=> prevCount-1)
  //     setCount((prevCount)=> prevCount-1)
  //     setCount((prevCount)=> prevCount-1)
  //     // c -= 1
  //     // console.log(c);
  // }

  let message;
  let click = 10 - count;

  if (count < 10) {
    message = (
      <div>
        <h2>you clicked {count} times</h2>
        <p>
          you are still remaining to click {click} mores times to unlock a
          reward😍
        </p>
      </div>
    );
  } else if (count === 10) {
    message = (
      <div>
        <h2>you clicked {count} times</h2>
        <h1>you unlocked a reward!</h1>
      </div>
    );
  } else if (count >= 11 && count <= 15) {
    message = (
      <div>
        <h2>you clicked {count} times</h2>
        <p>you are going to a next stage🌀...</p>
      </div>
    );
  } else {
    message = (
      <div>
        <blockquote>you are a mastery level...⚡</blockquote>
      </div>
    );
  }

  function Load() {
  return (
  <h1>loading</h1>
  )
}

function Success() {
  return(
    <h1>succeeed</h1>
  )
}

function Failure() {
  return(
    <h1>error</h1>
  )
}

  let display = () => {
    switch (data) {
      case "loading":
        return <Load />;
      case "succeeed":
        return <Success />;
      case "error":
        return <Failure />;
    }
  };

  return (
    <div>
      <h1>Click to unlock exciting rewards 🎉</h1>
      <button
        onClick={handleIncrease}
        style={{ backgroundColor: "red", padding: 20 }}
      >
        INCREASE
      </button>
      {message}
      {display()}
      {/* {count >= 10 ? (
        <p>unlocking the reward 10%</p>
      ) : (
        <h3>your score is under 10%</h3>
      )}
      {count >=20 && <p>you are master</p>} */}
      {/* <button onClick={handleDecrease}>DECREASE</button> */}
    </div>
  );
};

export default CountApp;


