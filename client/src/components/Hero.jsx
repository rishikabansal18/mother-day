import { motion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {

  const audioRef = useRef(null);

  const playMusic = () => {
    audioRef.current.play();
  };

  return (

    <section
      id="home"
      style={{
        height: "100vh",
        background:
          "linear-gradient(to right, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        padding: "20px",
      }}
    >

      {/* AUDIO */}

      <audio ref={audioRef} loop>
        <source
          src="/music.mp3"
          type="audio/mp3"
        />
      </audio>

      {/* FLOATING HEARTS */}

      <div className="hearts">
        <span>❤️</span>
        <span>💖</span>
        <span>💕</span>
        <span>🌸</span>
        <span>💗</span>
      </div>

      {/* TITLE */}

      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "clamp(40px, 10vw, 80px)",
          color: "#ff4d88",
          zIndex: 1,
          marginTop: "80px",
        }}
      >
        Happy Mother's Day 💖
      </motion.h1>

      {/* MESSAGE */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          marginTop: "20px",
          fontSize: "clamp(16px, 4vw, 24px)",
          width: "90%",
          maxWidth: "700px",
          zIndex: 1,
          lineHeight: "1.8",
        }}
      >
        Thank you Mom for your endless love,
        support and sacrifices 🌸
      </motion.p>

      {/* MUSIC BUTTON */}

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={playMusic}
        style={{
          marginTop: "30px",
          padding: "14px 30px",
          borderRadius: "50px",
          border: "none",
          background: "#ff4d88",
          color: "white",
          fontSize: "18px",
          cursor: "pointer",
          zIndex: 1,
          boxShadow:
            "0 0 20px rgba(255,77,136,0.6)",
        }}
      >
        🎵 Play Music
      </motion.button>

    </section>
  );
}