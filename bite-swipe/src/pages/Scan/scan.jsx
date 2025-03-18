import React, { useState, useEffect } from "react";

export default function Scan() {
  const [imageFile, setImageFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleClick = async () => {
    if (!imageFile) {
      console.log("No image selected.");
      return;
    }
  };

  return (
    <div className="App">
      <h1>Image Upload Tutorial</h1>
      <label for="myfile">Select a file:</label>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleClick}>Upload!</button>
    </div>
  );
}
