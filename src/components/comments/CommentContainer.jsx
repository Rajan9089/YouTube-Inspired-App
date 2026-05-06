import React from "react";
import Comment from "./Comment";
import CommentList from "./CommentList";

const CommentContainer = () => {
  const commentData = [
    {
      name: "Rajan",
      text: "lorem epsum",
      replies: [
        {
          name: "Rajan Kumar",
          text: "lorem epsum lorem5",
          replies: [
            {
              name: "Rajan",
              text: "lorem epsum",
              replies: [],
            },
          ],
        },
      ],
    },
    {
      name: "Rajan",
      text: "lorem epsum",
      replies: [
        {
          name: "Rajan",
          text: "lorem epsum",
          replies: [
            {
              name: "Rajan",
              text: "lorem epsum",
              replies: [
                {
                  name: "Rajan",
                  text: "lorem epsum",
                  replies: [],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Rajan",
      text: "lorem epsum",
      replies: [
        {
          name: "Rajan Kumar",
          text: "lorem epsum lorem5",
          replies: [
            {
              name: "Rajan",
              text: "lorem epsum",
              replies: [],
            },
          ],
        },
      ],
    },
    {
      name: "Rajan",
      text: "lorem epsum",
      replies: [
        {
          name: "Rajan Kumar",
          text: "lorem epsum lorem5",
          replies: [],
        },
      ],
    },
    {
      name: "Rajan",
      text: "lorem epsum",
      replies: [
        {
          name: "Rajan Kumar",
          text: "lorem epsum lorem5",
          replies: [
            {
              name: "Rajan",
              text: "lorem epsum",
              replies: [],
            },
          ],
        },
      ],
    },
  ];
  return (
    //! One level comments structure
    // <div className="m-5 p-2">
    //   <h1 className="text-2xl my-2 font-bold">Comments: </h1>
    //   {/* <Comment data={commentData[0]} /> */}
    //   {commentData.map((el, i) => {
    //     return <Comment data={el} />;
    //   })}
    // </div>

    //! nested level comments structure
    <div className="m-5 p-2">
      <h1 className="text-2xl my-2 font-bold">Comments:</h1>
      <CommentList comments={commentData} />
    </div>
  );
};

export default CommentContainer;
