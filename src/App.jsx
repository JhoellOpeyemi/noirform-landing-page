// pages import
import Home from "./pages/Home";

// components import
import Nav from "./components/Nav/Nav";
import SmoothScrollContainer from "./components/SmoothScrollContainer";

const App = () => {
  return (
    <SmoothScrollContainer>
      <>
        <Nav />
        <Home />
      </>
    </SmoothScrollContainer>
  );
};

export default App;
