import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TopBarAnnouncement() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(false), 20000);
    return () => clearTimeout(timer);
  }, []);

  const barStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: "#111111",
    color: "#ffffff",
    padding: "16px 40px",
    fontSize: "15px",
    fontWeight: 500,
    textAlign: "center",
    lineHeight: 1.6,
    zIndex: 9999,
    borderBottom: "2px solid #D4AF37",
    WebkitBackdropFilter: "none",
    backdropFilter: "none",
  };

  const closeBtn = {
    position: "absolute",
    right: "16px",
    top: "8px",
    background: "transparent",
    border: "none",
    color: "#D4AF37",
    fontSize: "28px",
    fontWeight: "bold",
    cursor: "pointer",
    lineHeight: 1,
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          style={barStyle}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <button
            style={closeBtn}
            onClick={() => setOpen(false)}
            aria-label="Close announcement"
          >
            ×
          </button>

          <div
            style={{
              color: "#D4AF37",
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            🎄 Festive Opening Hours 🎄
          </div>

          <div>We are delighted to welcome you on these extra opening days:</div>

          <div style={{ marginTop: "8px" }}>
            <strong>Sunday 27 December 2026</strong>
            {" — "}18:00–23:45
          </div>

          <div>
            <strong>Monday 28 December 2026</strong>
            {" — "}18:00–23:45
          </div>

          <div>
            <strong>Friday 1 January 2027</strong>
            {" — "}Lunch & Dinner
          </div>

          <div
            style={{
              color: "#D4AF37",
              fontWeight: 600,
              marginTop: "10px",
            }}
          >
            ✨ Merry Christmas & Happy New Year! ✨
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}