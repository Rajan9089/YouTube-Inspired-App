import React from "react";

const Shimmer = () => {
  return (
    <div className="flex flex-wrap">
      {Array(12)
        .fill("")
        .map((_, index) => (
          <div key={index} className="p-2 m-2 w-81 rounded-lg">
            {/* Thumbnail shimmer */}
            <div className="h-44 w-full bg-gray-300 rounded-lg animate-pulse"></div>

            {/* Text shimmer */}
            <div className="mt-3 space-y-2">
              <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-3/4 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-1/2 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
