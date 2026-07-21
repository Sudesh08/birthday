import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DancingDots from "./GirlDancing";
import midCircleImage from "../img/img36.jpeg";
import page1Left from "../img/img45.jpeg";
import page1Right from "../img/img48.jpeg";
import page2Right from "../img/img43.jpeg";
import page2Left from "../img/img44.jpeg";
import page3Left from "../img/img42.jpeg";
import page3Right from "../img/img41.jpeg";

import page5Right from "../img/img38.jpeg";
import page5Left from "../img/img37.jpeg";

import page6Right from "../img/img36.jpeg";
import page6Left from "../img/img49.jpeg";

import page7Right from "../img/img34.jpeg";
import page7Left from "../img/img33.jpeg";

import page8Right from "../img/img32.jpeg";
import page8Left from "../img/img47.jpeg";

import page4Right from "../img/img46.jpeg";
import page4Left from "../img/img39.jpeg";

const pages = [
  {
    left: page1Left,
    right: page1Right,
    text: "🎉 Happy Birthday! Preety 💖 , Wish you get all happiness in your life and just remember--",
  },
  { left: page2Left, right: page2Right, text: "✨ If no one supports you, I will !" },
  { left: page3Left, right: page3Right, text: "If no one proud of you, I will !" },
  { left: page4Left, right: page4Right, text: "If no one is there to listen you, I will !" },
  { left: page5Left, right: page5Right, text: "🎉 If no one understand you, I will !💖" },
  { left: page6Left, right: page6Right, text: "✨ If no one laugh with you, I will" },
  { left: page7Left, right: page7Right, text: "Your friend is always with you Preety" },
  { left: page8Left, right: page8Right, text: "Just be happy in your every part of your life." },
];

const BirthdayBook = () => {
  const [opened, setOpened] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-yellow-100 relative overflow-hidden">
      <DancingDots />

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: Math.random() * window.innerWidth }}
            animate={{ y: "-10vh" }}
            transition={{
              duration: 6 + Math.random() * 5,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="absolute text-pink-400 text-2xl"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* --- Final Empty Div Screen --- */}
      {finished ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-10">
          {/* 👉 Write your final para or add any components here */}
          <h1 className="text-4xl font-extrabold text-pink-600 drop-shadow-lg mb-4">
            💖 Okk Thats it. 💖
          </h1>
          <p className="text-xl text-purple-800 text-center max-w-2xl">
            Happy Birthday Preety! ❤️🎉
Sabse pehle late wish ke liye sorry. 😔
Tu meri best friend hai, aur mujhe bahut khushi hai ki tu meri life ka hissa hai. Pichhle 15 saalon mein tune hamesha mere achhe aur bure dono waqt mein mera saath diya hai, aur uske liye main hamesha thankful rahunga.

Hum shayad roz baat nahi karte, lekin jab bhi baat hoti hai, aisa lagta hai jaise kal hi baat hui thi. ❤️

Bhagwan kare teri zindagi hamesha khushiyon, pyaar aur success se bhari rahe. Once again, Happy Birthday! Aur late wish ke liye dil se maaf kar dena. 🎂🥳💖
          </p>
          <motion.button
            onClick={() => setFinished(false)}
            whileTap={{ scale: 0.9 }}
            className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-lg shadow-lg hover:scale-110 transition"
          >
            🔄 Back to Book
          </motion.button>
        </div>
      ) : !opened ? (
        // --- Closed Book Cover ---
        <motion.div
          initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="w-72 h-96 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl shadow-2xl flex flex-col items-center justify-center cursor-pointer border-4 border-yellow-200 relative"
          onClick={() => setOpened(true)}
        >
          {/* Circle Image */}
          <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg mb-4">
            <img
              src={midCircleImage}
              alt="Her"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <span className="text-2xl font-extrabold text-white animate-pulse drop-shadow-lg text-center">
            📖 Open Your Birthday Book
          </span>

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-xl border-4 border-white animate-ping opacity-40"></div>
        </motion.div>
      ) : (
        // --- Opened Book ---
        <motion.div
          initial={{ scale: 0.7, rotateY: -90, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-[950px] h-[550px] bg-white rounded-2xl shadow-2xl relative flex overflow-hidden border-8 border-pink-200"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={pageIndex}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -90 }}
              transition={{ duration: 0.8 }}
              className="flex w-full"
            >
              {/* Left Page */}
              <div className="w-1/2 p-6 bg-gradient-to-br from-pink-50 to-purple-100 border-r flex flex-col items-center justify-center relative">
                <motion.img
                  src={pages[pageIndex].left}
                  alt="left"
                  className="w-64 h-64 object-cover rounded-2xl shadow-2xl border-4 border-white"
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                />
              </div>

              {/* Right Page */}
              <div className="w-1/2 p-6 bg-gradient-to-br from-yellow-50 to-pink-100 flex flex-col items-center justify-center">
                <motion.img
                  src={pages[pageIndex].right}
                  alt="right"
                  className="w-64 h-64 object-cover rounded-full shadow-2xl border-4 border-white"
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                />
                <motion.p
                  key={pageIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 text-xl text-center font-semibold text-purple-700 drop-shadow-md"
                >
                  {pages[pageIndex].text}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-between px-8">
            {/* Prev Button */}
            <motion.button
              onClick={() => setPageIndex((p) => Math.max(p - 1, 0))}
              disabled={pageIndex === 0}
              whileTap={{ scale: 0.9 }}
              className="bg-pink-500 text-white px-6 py-2 rounded-lg shadow-lg hover:scale-110 transition disabled:opacity-40"
            >
              ⬅ Prev
            </motion.button>

            {/* Next or Close depending on page */}
            {pageIndex === pages.length - 1 ? (
              <motion.button
                onClick={() => {
                  setOpened(false);
                  setPageIndex(0);
                  setFinished(true); // 👉 show empty div after finishing
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-red-500 text-white px-6 py-2 rounded-lg shadow-lg hover:scale-110 transition"
              >
                ✨ Close Book
              </motion.button>
            ) : (
              <motion.button
                onClick={() =>
                  setPageIndex((p) => Math.min(p + 1, pages.length - 1))
                }
                whileTap={{ scale: 0.9 }}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg shadow-lg hover:scale-110 transition"
              >
                Next ➡
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BirthdayBook;
