import { motion } from "framer-motion";

export default function Gallery() {

  const photos = [

    {
      id: 1,
      image: "/images/mom1.jpeg",
      title: "Best Mom ❤️",
    },

    {
      id: 2,
      image: "/images/mom2.jpeg",
      title: "My Inspiration 🌸",
    },

    {
      id: 3,
      image: "/images/fam.jpeg",
      title: "Family Memories 💕",
    },

  ];

  return (

    <section
      id="gallery"
      style={{
        minHeight: "100vh",
        background: "#111827",
        color: "white",
        padding: "120px 20px",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          color: "#ff4d88",
          marginBottom: "50px",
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
        }}
      >

        {photos.map((photo) => (

          <motion.div
            whileHover={{
              scale: 1.05,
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