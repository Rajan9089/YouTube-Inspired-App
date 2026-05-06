import { current } from "@reduxjs/toolkit";
import React, { useEffect, useRef, useState } from "react";

const Demo2 = () => {
  console.log("Rendering Demo2 ...");

  const [y, setY] = useState(0);
  let x = 0;
  let ref = useRef(0);

  /*
  let ref = useRef(0);
  console.log(ref);  // {current: 0} return an object
  ref.current = ref.current + 1;
  console.log(ref); // {current: 1}
  console.log(ref.current); // 1
   */

  const i = useRef(null);
  // let i = {
  //   current: null,
  // };  // it's bad way 
  useEffect(() => {
    i.current = setInterval(() => {
      console.log("Namaste react " + Math.random());
    }, 1000);

    // return () => {
    //   clearInterval(i.current);
    // };  // i will only clear the interval , when clicked on the button
  }, []);

  return (
    <div className="m-4 p-2 w-96 border border-black ">
      <div>
        <button
          className="m-10 p-2 bg-green-500 rounded-lg"
          onClick={() => {
            x = x + 1;
            console.log("X = " + x);
          }}
        >
          Increment X
        </button>

        <span className="font-bold text-2xl">Let = {x}</span>
      </div>
      <div>
        <button
          className="m-10 p-2 bg-green-500 rounded-lg"
          onClick={() => {
            setY(y + 1);
          }}
        >
          Increment Y
        </button>

        <span className="font-bold text-2xl">Let = {y}</span>
      </div>
      <div>
        <button
          className="m-10 p-2 bg-green-500 rounded-lg"
          onClick={() => {
            ref.current = ref.current + 1;
            console.log("Ref = " + ref.current);
          }}
        >
          Increment Ref
        </button>

        <span className="font-bold text-2xl">Ref = {ref.current}</span>
        <button
          className="bg-red-700 p-4 m-4 text-white font-bold rounded-lg"
          onClick={() => {
            clearInterval(i.current);
          }}
        >
          Stop Printing inside setInterval
        </button>
      </div>
    </div>
  );
};

export default Demo2;
