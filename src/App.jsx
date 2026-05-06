import React from "react";
import "./App.css";
import Head from "./components/Head";
import Body from "./components/Body";

// Redux toolkit setup
import { Provider } from "react-redux";
import store from "./utils/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainContainer from "./components/MainContainer";
import WatchPage from "./components/WatchPage";
import Demo from "./components/important-hooks/Demo";
import Demo2 from "./components/important-hooks/Demo2";

// React router setup
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <MainContainer />,
      },
      {
        path: "/watch",
        element: <WatchPage />,
      },
      // {
      //   path: "/demo",
      //   element: (
      //     <>
      //       <Demo />
      //       <Demo2 />
      //     </>
      //   ),
      // },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <div>
        {/* <Head />
        <Body />  only Body component changes so, write logic here only
        
        */}

        <Head />
        <RouterProvider router={appRouter} />
      </div>
    </Provider>
  );
}

export default App;
