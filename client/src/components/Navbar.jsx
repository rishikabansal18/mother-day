import { motion } from "framer-motion";

export default function Navbar() {

  return (

    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1 }}
      style={{
        position: "fixed",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(10px)",
        color: "white",
        zIndex: 1000,
        flexWrap: "wrap",
      }}
    >

      <h1
        style={{
          color: "#ff4d88",
          fontSize: "40px",
        }}
      >
        Mom ❤️
      </h1>

      <div
        style={{
          display: "flex",
          gap: "15px",
          fontSize: "20px",
        }}
      >
        <a href="#home">Home</a>
        <a href="#gallery">Gallery</a>
        <a href="#message">Message</a>
      </div>

    </motion.nav>
  );
}