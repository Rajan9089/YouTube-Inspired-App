import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../../utils/chatSlice";
import { generateRandomMessage, generateRandomName } from "../../utils/helper";

const LiveChat = () => {
  const dispatch = useDispatch();

  const [liveMessage, setLiveMessage] = useState("");

  const chatMessages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const interval = setInterval(() => {
      // console.log("API Polling");

      //! API Polling by redux toolkit
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: generateRandomMessage(20) + " 🚀",
        }),
      );
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div className="w-full h-[600px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
        {/* <ChatMessage name="Rajan Kumar" message="Namaste react youtube" /> */}

        {chatMessages.map((el, i) => {
          return <ChatMessage key={i} name={el.name} message={el.message} />;
        })}
      </div>
      <form
        className="w-full p-2 ml-2 border border-black"
        onSubmit={(e) => {
          e.preventDefault();
          // console.log("On form Submit" + liveMessage);
          dispatch(addMessage({
            name: "Rajan Kumar",
            message: liveMessage
          }))
          
          setLiveMessage(""); /// afterr sending clear the input screen
        }}
      >
        <input
          className="px-2 w-91 border border-brown-200 rounded-lg"
          value={liveMessage}
          onChange={(e) => {
            setLiveMessage(e.target.value);
          }}
          type="text"
        />
        <button className="px-2 mx-2 bg-green-400 rounded-lg">Send</button>
      </form>
    </>
  );
};

export default LiveChat;
