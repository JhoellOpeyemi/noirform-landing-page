// component import
import Hero from "../components/Hero/Hero";
import NewDrop from "../components/NewDrop/NewDrop";
import LookBook from "../components/LookBook/LookBook";

const Home = () => {
  return (
    <>
      <Hero />
      <div className="container">
        <NewDrop />
        <LookBook />
      </div>
    </>
  );
};

export default Home;
