import React, { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constant";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";
const VideoContainer = () => {
  const [videos, setVideos] = useState([]);

  const getVideos = async () => {
    const res = await fetch(YOUTUBE_VIDEOS_API);
    const jsonData = await res.json();
    // console.log(jsonData);
    // console.log(jsonData.items);
    setVideos(jsonData.items);
  };

  useEffect(() => {
    getVideos();
  }, []);

  // ✅ Guard condition
  if (videos.length === 0) return <Shimmer/>;

  return (
    <div className="flex flex-wrap">
      {/* <VideoCard info={videos[0]}/> */}

      {/* {videos.map((el)=>{  // el = video as per iteration
        return <VideoCard key={el.id} info = {el}/>
      })} */}

      {videos.map((el) => {
        // el = video as per iteration
        return (
          <Link to={"/watch?v=" + el.id} key={el.id}>
            <VideoCard  info={el} />
          </Link>
        );
      })}
    </div>
  );
};

export default VideoContainer;
