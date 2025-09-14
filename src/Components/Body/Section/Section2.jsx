import React from "react";

function Section2() {
  return (
    <>
      <div className="top2 flex justify-center items-center flex-col">
        <div className="content2 flex justify-center items-center flex-col">
          <div className="flex justify-center items-center  flex-col">
            <h1>Use as Extension</h1>
            <p>
              Customise the app with plugins, custom themes and multiple text
              editors (Rich Text or Markdown). Or create your own scripts and
              plugins using the Extension API.
            </p>
          </div>

          <button className="flex justify-center items-center">
            Let’s Go <img src="./IMG/Arr.png" alt="" />{" "}
          </button>
        </div>

        <div className="imgCont">
          <img src="./IMG/Image-container.svg" alt="" />
        </div>
      </div>
    </>
  );
}

export default Section2;
