import React from 'react'

const VideoCard = ({info}) => {
   
    // console.log(info); // {kind: 'youtube#video', etag: 'ZPYY47TPCKqAwqwHeFzoFpzGJVM', id: 'Moj9Enj6P10', snippet: {…}, contentDetails: {…}, …}

    let {snippet , statistics} = info;
    let {channelTitle , title, thumbnails} = snippet;

    
  return (
    <div className='p-2 m-2 w-81 shadow-lg cursor-pointer hover:shadow-2xl'>
      <img className='rounded-lg' src={thumbnails.medium.url} alt="thumbnail" />
      <ul className=''>
        <li className='font-bold py-2'>{title}</li>
        <li>{channelTitle}</li>
        <li>{statistics.viewCount} views</li>
      </ul>
    </div>
  )
}

export default VideoCard
