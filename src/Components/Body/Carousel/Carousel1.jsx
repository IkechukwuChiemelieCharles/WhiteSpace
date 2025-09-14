import React from "react";

function Carousel1({
  toggle1,
  setToggle1,
  toggle2,
  setToggle2,
  toggle3,
  setToggle3,
}) {
  return (
    <div className={toggle1 ? "first" : "hide"}>
      <h3>Free</h3>
      <h2>$0</h2>

      <p>Capture ideas and find them quickly</p>
      <ul className="flex justify-center items-start flex-col">
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" /> Sync unlimited devices
        </li>
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" />
          10 GB monthly uploads
        </li>
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" />
          200 MB max. note size
        </li>
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" />
          Customize Home dashboard and access extra widgets
        </li>
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" />
          Connect primary Google Calendar account
        </li>
        <li className="flex justify-center items-center ">
          <img src="./IMG/Icon.png" alt="" />
          Add due dates, reminders, and notifications to your tasks
        </li>
      </ul>

      <button>Get Started</button>
    </div>
  );
}

export default Carousel1;
