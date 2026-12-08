
import React, { useState, useEffect } from "react";

function App() {

  const images = [
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=90",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=90",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=90",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600&q=90"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  function nextImage() {
    setCurrentIndex((currentIndex + 1) % images.length);
  }

  // Previous Image
  function previousImage() {
    setCurrentIndex(
      (currentIndex - 1 + images.length) % images.length
    );
  }

  // Automatic Image Rotation
  useEffect(function() {

    const timer = setInterval(function() {

      setCurrentIndex(function(index) {
        return (index + 1) % images.length;
      });

    }, 3000);

    return function() {
      clearInterval(timer);
    };

  }, []);

  return (

    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #141e30, #243b55)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial",
      color: "white",
      padding: "20px",
      boxSizing: "border-box"
    }}>

      <h1 style={{
        fontSize: "40px",
        color: "#ffd369",
        textShadow: "2px 2px 5px black",
        marginBottom: "25px"
      }}>
        Image Carousel
      </h1>

      {/* Display Image */}

      <img
        src={images[currentIndex]}
        alt="Carousel"
        style={{
          width: "800px",
          maxWidth: "90vw",
          height: "450px",
          objectFit: "cover",
          borderRadius: "20px",
          border: "4px solid white",
          boxShadow: "0px 8px 20px black"
        }}
      />

      <h3 style={{
        color: "#ffd369",
        fontSize: "20px"
      }}>
        Image {currentIndex + 1} of {images.length}
      </h3>

      {/* Navigation Buttons */}

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "15px"
      }}>

        <button
          onClick={previousImage}
          style={{
            background: "#ff6b6b",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Previous
        </button>

        <button
          onClick={nextImage}
          style={{
            background: "#00b894",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Next
        </button>

      </div>

      <p style={{
        color: "#dfe6e9",
        marginTop: "20px",
        fontSize: "14px"
      }}>
        Images change automatically every 3 seconds
      </p>

    </div>

  );
}

export default App;
