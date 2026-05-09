import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {

  const audioRef = useRef(null);

  useEffect(() => {

    const music = audioRef.current;

    // autoplay muted
    music.play();

    // enable sound after first touch/click
    const enableAudio = () => {

      music.muted = false;

      music.play();

      document.removeEventListener(
        "click",
        enableAudio
      );

      document.removeEventListener(
        "touchstart",
        enableAudio
      );
    };

    document.addEventListener(
      "click",
      enableAudio
    );

    document.addEventListener(
      "touchstart",
      enableAudio
    );

  }, []);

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
      }}
    >

      {/* MUSIC */}

      <audio
        ref={audioRef}
        autoPlay
        loop
        muted
      >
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
          fontSize: "70px",
          color: "#ff4d88",
          zIndex: 1,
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
          fontSize: "22px",
          width: "70%",
          zIndex: 1,
          lineHeight: "1.8",
        }}
      >
        Thank you for always there for us,
        we love you a lot 🌸
      </motion.p>

    </section>
  );
}