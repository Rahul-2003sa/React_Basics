import React from "react";
import img1 from "../pics/1.jpg"
import img2 from "../pics/2.jpg"
import img3 from "../pics/3.jpg"
export default function Gallery() {
  return (
    <div style={{ padding: "20px", textAlign: "center", fontFamily: "Arial" }}>
      <h2>Image Gallery</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
        <img
          src={img1}
          alt="Gallery 1"
          style={{ width: "300px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
        />
        <img
          src={img2}
          alt="Gallery 2"
          style={{ width: "300px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
        />
        <img
          src={img3}
          alt="Gallery 3"
          style={{ width: "300px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
        />
      </div>
    </div>
  );
}
