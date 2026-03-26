import { motion } from "framer-motion";
import Cta from "./UI/Cta";

export default function GreetingsModal({ show, setShow }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-on-surface rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
      >
        {/* Icon */}
        <div className="text-4xl mb-4">✅</div>

        {/* Title */}
        <h2 className="text-xl text-black font-semibold mb-2">
          Message sent successfully
        </h2>

        {/* Description */}
        <p className="text-black mb-6">
          Thanks for reaching out! We'll get back to you within 24 hours.
        </p>

        {/* CTA */}
        <Cta text="BOOK A FREE CALL" />

        {/* Close */}
        <button
          onClick={() => setShow(false)}
          className="text-sm ml-5 cursor-pointer text-black hover:underline"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}