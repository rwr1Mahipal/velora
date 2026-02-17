import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Hero";
import New from "./New";
import Ship from "./Ship";
import Featured from "./Featured";
import Nightfall from "./Nightfall";
import Join from "./Join";
import Why from "./Why";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#featured") {
      const el = document.getElementById("featured");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      {/* New Drops */}
      <Featured />
      {/* Ship your website quickly */}
      <Ship />
      {/* Featured Drops */}
      <New />
      <Nightfall />
      <Join />
      <Why />

       
    </>
  )
}

export default Home;
