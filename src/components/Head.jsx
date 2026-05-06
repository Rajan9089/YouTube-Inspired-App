import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constant";
import { cacheResults } from "../utils/searchSlice";
const Head = () => {
  //! LOGIC TO TOOGLE Sidebar
  const dispatch = useDispatch();
  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  //! Logic to cache search result
  const searchCache = useSelector((store) => store.search);
  /**
   *  searchCache = {
   *      "iphone" : ["iphone 11", "iphone 14"]
   *  }
   *  searchQuery = "iphone"
   */

  const [searchQuery, setSearchQuery] = useState(""); //  console.log(searchQuery);
  const [suggestion, setSuggestion] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);

  useEffect(() => {
    // getSearchSuggestions();
    // console.log(searchQuery);

    //! Debouncing
    // make an API call after every keypress. But if the difference b/w two keypress is les than 200ms say,
    // decline the API call.

    // const timer = setTimeout(() => {
    //   getSearchSuggestions();
    // }, 200);

    const timer = setTimeout(() => {
      //! Caching
      if (searchCache[searchQuery]) {
        setSuggestion(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    if (!searchQuery) return;

    try {
      console.log("API call - " + searchQuery);
      let res = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      let jsonData = await res.json();
      // console.log(jsonData[1]);
      setSuggestion(jsonData[1]);

      //! Update the Cache
      dispatch(
        cacheResults({
          [searchQuery]: jsonData[1],
        }),
      );
    } catch (e) {
      console.log(e);
    }
  };

  /*
    !Debouncing dry run
  key - i
  - render the component
  - useEffect(); 
  - start timer => make api call after 200 ms

  key - ip
  - (at first,by reconcilliation process, component get destroy and uske sath(useEffect wala return method will also clear the timeout)
  - re-render the component
  - useEffect()
  - start the new timer => make an api call after 200 ms
   */

  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg">
      <div className="flex col-span-1">
        <img
          onClick={() => toggleMenuHandler()}
          className="h-8 cursor-pointer"
          src="https://static.vecteezy.com/system/resources/previews/002/292/406/non_2x/hamburger-menu-line-icon-free-vector.jpg"
          alt="hamburger-menu-logo"
        />
        <a href="">
          <img
            className="h-8 mx-2"
            src="https://logos-world.net/wp-content/uploads/2020/04/YouTube-Logo.png"
            alt="youtube-logo"
          />
        </a>
      </div>
      {/* Search */}
      <div className="col-span-10 px-10">
        <div>
          <input
            className="w-1/2 border border-gray-400 p-2 rounded-l-full"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestion(true)}
            onBlur={() => setShowSuggestion(false)}
          />
          <button className="border border-gray-400 px-5 py-2 rounded-r-full bg-gray-100">
            🔍
          </button>
        </div>
        {showSuggestion && (
          <div className="absolute bg-white py-2 px-2 w-[33.27rem] shadow-lg rounded-lg border border-gray-100">
            <ul>
              {suggestion.map((el) => {
                return (
                  <li
                    key={el}
                    onMouseDown={() => {
                      setSearchQuery(el);
                      setShowSuggestion(false);
                    }}
                    className="py-2 px-3 shadow-sm hover:bg-gray-100 cursor-pointer"
                  >
                    🔍 {el}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
      <div className="col-span-1">
        <img
          className="h-8"
          src="https://static.vecteezy.com/system/resources/previews/019/879/186/original/user-icon-on-transparent-background-free-png.png"
          alt="User-logo"
        />
      </div>
    </div>
  );
};

export default Head;
