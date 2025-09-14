import React from "react";

function Section1() {
  return (
    <>
      <div className="top flex justify-center items-center flex-col">
        <div className="content flex justify-center items-center flex-col">
          <div className="flex justify-center items-center  flex-col">
            <h1>Project Management</h1>
            <p>
              Images, videos, PDFs and audio files are supported. Create math
              expressions and diagrams directly from the app. Take photos with
              the mobile app and save them to a note.
            </p>
          </div>

          <button className="flex justify-center items-center">
            Get Started <img src="./IMG/Arr.png" alt="" />{" "}
          </button>
        </div>

        <div className="imgCont">
          <img src="./IMG/Image-container.svg" alt="" />
        </div>
      </div>
      <div className="bottom flex justify-center items-center flex-col-reverse">
        <div className="imgCont">
          <img src="./IMG/Work Together Image.svg" alt="" />
        </div>
        <div className="content flex justify-center items-center flex-col">
          <div className="flex justify-center items-center flex-col">
            <h1>Work together</h1>
            <p>
              With whitepace, share your notes with your colleagues and
              collaborate on them. You can also publish a note to the internet
              and share the URL with others.
            </p>
          </div>
          <button className="flex justify-center items-center">
            Try it now <img src="./IMG/Arr.png" alt="" />
          </button>
        </div>
      </div>
    </>
  );
}

export default Section1;
