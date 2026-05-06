import React, { useMemo, useState } from "react";
import { nthPrime } from "../../utils/helper";

const Demo = () => {
  const [val, setVal] = useState(1);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  // some heavy calculation
  // console.log("rendering Demo component");

  // const nthPrimeNumber = () => {
  //   console.log("calculating prime number of " + val);
  //   return nthPrime(val);
  // };

  /*
  const a = () => 5;        // returns 5 ✅
  const b = () => { 5 };   // returns undefined ❌
  const c = () => { return 5 }; // returns 5 ✅
  If you use {} in an arrow function, you must return something.

   */
  const nthPrimeNumber = useMemo(() => {
    return nthPrime(val);
  }, [val]);
  return (
    <div
      className={
        "m-4 p-2 w-96 border border-black " +
        (isDarkTheme && "bg-gray-900 text-white")
      }
    >
      <div>
        <button
          className="m-10 p-2 bg-green-500 rounded-lg"
          onClick={() => setIsDarkTheme(!isDarkTheme)}
        >
          Theme
        </button>

        <input
          className="border border-black w-72 px-2"
          type="number"
          value={val}
          onChange={(e) => {
            setVal(Number(e.target.value));
          }}
        />
      </div>
      <div>
        <h1 className="mt-4 font-bold text-2xl">
          nthPrimeNumber is: {nthPrimeNumber}
          {/* nthPrimeNumber is: {nthPrimeNumber()} */
          /**to print console.log("calculating prime number of " + val); */}
        </h1>
      </div>
    </div>
  );
};

export default Demo;
