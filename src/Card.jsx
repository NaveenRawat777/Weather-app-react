import React from "react";

function Card({data}) {
  return (
    <div className="text-white mt-2">
      <h1>
        City: {data.name},{data.sys?.country}
      </h1>
      <h2>Temperature: {data.main?.temp} *C</h2>
    </div>
  );
}

export default Card;
