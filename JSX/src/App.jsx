import "./App.css";
import { Fragment } from "react";

let ak = "hiiiii";

let isLogged = true;

function App() {
  return (
    <Fragment key={1}>
      <h1 style={{ backgroundColor: "red", color: "yellow", padding: 20 }}>
        welcome react jsx
      </h1>
      <label htmlFor="user">user:</label>
      <input type="text" name="" id="" />
      <p>{ak}</p>
      {isLogged && <h2>xyz...</h2>}
    </Fragment>
  );
}

export default App;
