import CountApp from "./CountApp";


const Body = () => {
  function clicked(e) {
    console.log(e.target.innerText);
    console.log("hi");
  }

  let user = "akkkkk";

  function clicked1(event) {
    console.log(event.target.innerText);
  }

  let headstyle = {
    backgroundColor: "yellow",
    color: "black",
  };
  return (
    <div>
      <main>
        <h1 style={headstyle}>react.js-{user}</h1>
        <button onClick={clicked}>Click</button>
        <button
          onClick={(e) => {
            clicked1(e);
          }}
        >
          BUTTON
        </button>
        <CountApp/>
      </main>
    </div>
  );
};

export default Body;
