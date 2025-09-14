import Nav from "./Components/Head/Nav";

import Menu from "./Components/Head/Menu";
import Section1 from "./Components/Body/Section/Section1";
import Section2 from "./Components/Body/Section/Section2";
import Section3 from "./Components/Body/Section/Section3";
import Carousel1 from "./Components/Body/Carousel/Carousel1";
import Carousel2 from "./Components/Body/Carousel/Carousel2";
import Carousel3 from "./Components/Body/Carousel/Carousel3";
import { useState } from "react";
function App() {
  const [toggle1, setToggle1] = useState(false);
  const [toggle2, setToggle2] = useState(true);
  const [toggle3, setToggle3] = useState(false);

  return (
    <>
      <div className="container flex  justify-center items-center">
        <div className="innerContainer flex flex-col justify-center items-center">
          <header className="flex flex-col justify-center items-center">
            <Nav />

            <Menu />
          </header>
          <section className="section1 flex justify-center items-center">
            <div className="innerSec flex justify-center items-center flex-col">
              <Section1 />
            </div>
          </section>

          <section className="section2 flex justify-center items-center">
            <div className="innerSec flex justify-center items-center flex-col">
              <Section2 />
            </div>
          </section>

          <section className="section3 flex justify-center items-center">
            <div className="innerSec flex justify-center items-center flex-col-">
              <Section3 />
            </div>
          </section>

          <div className="carousel flex justify-center  items-center flex-col">
            <div className="innerCarousel flex justify-center items-center flex-col">
              <Carousel1
                toggle1={toggle1}
                setToggle1={setToggle1}
                toggle2={toggle2}
                setToggle2={setToggle2}
                toggle3={toggle3}
                setToggle3={setToggle3}
              />
              <Carousel2
                toggle1={toggle1}
                setToggle1={setToggle1}
                toggle2={toggle2}
                setToggle2={setToggle2}
                toggle3={toggle3}
                setToggle3={setToggle3}
              />
              <Carousel3
                toggle1={toggle1}
                setToggle1={setToggle1}
                toggle2={toggle2}
                setToggle2={setToggle2}
                toggle3={toggle3}
                setToggle3={setToggle3}
              />
            </div>

            <div className="toggle flex justify-center items-center">
              <span
                onClick={() => {
                  setToggle1(true);
                  setToggle2(false);
                  setToggle3(false);
                  console.log("done");
                }}
              ></span>
              <span
                onClick={() => {
                  setToggle1(false);
                  setToggle2(true);
                  setToggle3(false);
                }}
              ></span>
              <span
                onClick={() => {
                  setToggle1(false);
                  setToggle2(false);
                  setToggle3(true);
                }}
              ></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
