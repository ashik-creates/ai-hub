import Banner from "./components/Banner/Banner";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer/Footer";
import Models from "./components/Models/Models";
import Tabs from "./components/Tabs/Tabs";
import { useState } from "react";

const dataPromise = async () => {
  const res = await fetch("/models.json");
  return res.json();
};

const modelsPromise = dataPromise();

function App() {
  const [tabActive, setTabActive] = useState("model");
  return (
    <>
      <NavBar />
      <Banner />
      <Tabs tabActive={tabActive} setTabActive={setTabActive} />
      <Models modelsPromise={modelsPromise} />
      <Footer />
    </>
  );
}

export default App;
