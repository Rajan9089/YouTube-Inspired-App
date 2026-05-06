import React from "react";

const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="flex items-center shadow-sm bg-gray-100 p-2 rounded-lg my-2">
      <img
        className="w-15 h-10"
        src="https://static.vecteezy.com/system/resources/previews/019/879/186/original/user-icon-on-transparent-background-free-png.png"
        alt="user"
      />
      <div className="px-2 ">
        <p className="font-bold">{name}</p>
        <p >{text}</p>
      </div>

    </div>
  );
};

export default Comment;
