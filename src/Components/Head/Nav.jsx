import React from "react";

function Nav() {
  return (
    <nav className=" flex  justify-center items-center">
      <div className="innerNav flex justify-between items-center">
        <div className="logoCont">
          <img src="./IMG/Logo.svg" alt="" />
        </div>
        <div className="harmCont">
          <img src="./IMG/Harm.svg" alt="" />
        </div>
      </div>
    </nav>
  );
}

export default Nav;
