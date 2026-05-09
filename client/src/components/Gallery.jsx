import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Gallery() {

  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/photos")
      .then((res) => res.json())
      .then((data) => setPhotos(data));
  }, []);

  return (
    <section
      id="gallery"
      style={{
        minHeight: "100vh",
        background: "#111827",
        color: "white",
        padding: "100px 50px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          color: "#ff4d88",
        }}
      >
        Memories 💕
      </h1>

      <div
        style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "50px",
        }}
      >

        {photos.map((photo) => (

          <motion.div
            whileHover={{
              scale: 1.05,
              rotateY: 10,
            }}
            key={photo.id}
            style={{
              width: "300px",
              background: "#1e293b",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >

            <img
              src={photo.image}
              style={{
                width: "100%",
                height: "350px",
                objectFit: "cover",
              }}
            />

            <h2
              style={{
                textAlign: "center",
                padding: "20px",
              }}
            >
              {photo.title}
            </h2>

          </motion.div>

        ))}

      </div>
    </section>
  );
}