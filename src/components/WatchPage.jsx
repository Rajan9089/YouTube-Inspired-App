import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentContainer from "./comments/CommentContainer";
import LiveChat from "./livechat/LiveChat";

const WatchPage = () => {
  // const [URLSearchParams, SetURLSearchParams] = useSearchParams();
  const [URLSearchParams] = useSearchParams();
  // console.log(URLSearchParams); // URLSearchParams {size: 1}
  // console.log(URLSearchParams.get("v")); // AZGfCK1yTTI

  // Closing the sidebar when WatchPage loads
  // to by default close the sidebar whenever any video is opened (or in easy way this WatchPage component is rendered)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <div className="w-full">
      {/* WatchPage */}
      <div className="px-5 flex">
        <div>
          <iframe
            width="1030"
            height="600"
            src={"https://www.youtube.com/embed/" + URLSearchParams.get("v")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="w-full">
          <LiveChat />
        </div>
      </div>
      <CommentContainer />
    </div>
  );
};

export default WatchPage;
