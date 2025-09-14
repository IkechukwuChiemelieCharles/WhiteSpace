import React from "react";

function Menu() {
  return (
    <menu className="flex  justify-center items-center">
      <div className="innerMenu flex flex-col justify-center items-center">
        <div className="leftContent flex flex-col justify-center items-center">
          <div className="flex flex-col w-full justify-center items-center">
            <h1>Get More Done with whitepace</h1>
            <p>
              Project management software that enables your teams to
              collaborate, plan, analyze and manage everyday tasks
            </p>
          </div>
          <button className="flex justify-center items-center">
            Try TasKey Free <img src="./IMG/Arr.png" alt="" />{" "}
          </button>
        </div>
        <div className="rightContent">
          <img src="./IMG/Box.png" alt="" />
        </div>
      </div>
    </menu>
  );
}

export default Menu;
