import { motion } from "framer-motion";

export default function Navbar() {

  return (

    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1 }}
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 30px",
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(10px)",
        color: "white",
        flexWrap: "wrap",
      }}
    >

      {/* LOGO */}

      <h1
        style={{
          color: "#ff4d88",
          fontSize: "50px",
        }}
      >
        Mom ❤️
      </h1>

      {/* MENU */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          fontSize: "22px",
        }}
      >
        <a href="#home">Home</a>
        <a href="#gallery">Gallery</a>
        <a href="#message">Message</a>
      </div>

    </motion.nav>
  );
}