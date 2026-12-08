import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Body from "./Components/Body";

function App() {

  let user = "akashuuuu";

  let ak = 45;

  return <>
  <Header user={user}/>
  <Footer name={ak}/>
  <Body/>
  </>;
}

export default App