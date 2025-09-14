import React from "react";

function Section3() {
  return (
    <>
      <div className="bottom2 flex justify-center items-center flex-col">
        <div className="imgCont">
          <img src="./IMG/Image-container.svg" alt="" />
        </div>
        <div className="content2 flex justify-center items-center flex-col">
          <div className="flex justify-center items-center flex-col">
            <h1>Customise it to your needs</h1>
            <p>
              Customise the app with plugins, custom themes and multiple text
              editors (Rich Text or Markdown). Or create your own scripts and
              plugins using the Extension API.
            </p>
          </div>
          <button className="flex justify-center items-center">
            Let’s Go <img src="./IMG/Arr.png" alt="" />
          </button>
        </div>
      </div>
    </>
  );
}

export default Section3;
