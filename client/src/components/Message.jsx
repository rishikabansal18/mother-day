import { motion } from "framer-motion";

export default function Message() {

  return (
    <section
      id="message"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #0f172a, #111827)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        textAlign: "center",
      }}
    >

      <motion.h1
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "60px",
          color: "#ff4d88",
        }}
      >
        Special Message 💌
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          width: "60%",
          marginTop: "30px",
          lineHeight: 2,
          fontSize: "22px",
        }}
      >
        Mummy, thank you for being my strength,
        my happiness and my biggest inspiration.
        love you forever ❤️
      </motion.p>

    </section>
  );
}