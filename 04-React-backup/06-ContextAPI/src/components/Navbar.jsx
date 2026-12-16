import React, { useState } from "react";

export const Navbar = ({ getdata }) => {
  const [newtheam, setnewtheam] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className="mt-3"
      >
        <input
          value={newtheam}
          onChange={(e) => {
            setnewtheam(e.target.value);
          }}
          className="border px-2 rounded"
          type="text"
          placeholder="Enter the theam"
        />
      </form>
      <button
        onClick={() => {
          getdata(newtheam);
        }}
        className="text-1xl bg-sky-400 text-white px-2 mt-2 py-2 rounded"
      >
        Change the theam
      </button>
    </div>
  );
};
