"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Gift, Star, PartyPopper } from "lucide-react";
import Confetti from "react-confetti";
import Image from "next/image";

export default function Home() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>(
    [],
  );
  const [noClickCount, setNoClickCount] = useState(0);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Generate floating hearts
  useEffect(() => {
    const newHearts = [];
    for (let i = 0; i < 12; i++) {
      newHearts.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      });
    }
    setHearts(newHearts);
  }, []);

  const handleNoHover = () => {
    if (containerRef.current && noButtonRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();

      const maxX = container.width - button.width - 40;
      const maxY = container.height - button.height - 40;

      const randomX = (Math.random() * maxX - maxX / 2) * 0.6;
      const randomY = (Math.random() * maxY - maxY / 2) * 0.6;

      setNoPosition({ x: randomX, y: randomY });
      setNoHoverCount((prev) => prev + 1);
    }
  };

  const handleNoTouch = (e: React.TouchEvent) => {
    e.preventDefault();
    handleNoHover();
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 8000);
  };
  const [scale, setScale] = useState(1);
  const handleOnClick = () => {
    setScale((prev) => prev + 0.1);
    setNoClickCount((prev) => prev + 1);
  };

  return (
    <div
      ref={containerRef}
      className="flex h-screen items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-100 p-4 relative overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-rose-300/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "10%", right: "10%" }}
        />
      </div>

      {/* Background floating hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300/30"
          style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        >
          <Heart
            size={15 + Math.random() * 25}
            fill="currentColor"
            className="drop-shadow-lg"
          />
        </motion.div>
      ))}

      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none"
          >
            <Confetti
              width={typeof window !== "undefined" ? window.innerWidth : 1920}
              height={typeof window !== "undefined" ? window.innerHeight : 1080}
              recycle={false}
              numberOfPieces={500}
              gravity={0.15}
              colors={["#f43f5e", "#ec4899", "#d946ef", "#8b5cf6"]}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {(noClickCount >= 5 || noHoverCount >= 5) && !yesClicked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-10 right-10 z-40 w-40 h-40 flex flex-col items-center gap-2"
        >
          <p>You hate me😥</p>
          <Image
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWg5MHNsZHRlN3N1cmc2cXM5ZzBocDB3aWdtM2R4cHcxdDd2OXE5cCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/dCwNmR9BBOzKpiBQOs/giphy.gif"
            alt="persistent effort"
            width={160}
            height={160}
            unoptimized
            className="w-full h-full"
          />
          {/* Extra GIF when reaching 10 */}
          {(noClickCount >= 10 || noHoverCount >= 10) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-32 h-32"
            >
              <Image
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjg3dnlpZjBxd3IwNGZ5NTljNmQ0NG5pbHNndjlteGFweHliOTY3MyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TpsuCxwsNH8gatbpR5/giphy.gif"
                alt="final GIF"
                width={128}
                height={128}
                unoptimized
                className="w-full h-full"
              />
            </motion.div>
          )}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {yesClicked ? (
          // Success Screen
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center max-w-2xl relative z-10"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-600 bg-clip-text text-transparent mb-4">
                Yay! You said YES! <span className="text-7xl">FAVOUR!!!!</span>
                🎉
              </h1>
              <p className="text-xl md:text-2xl text-rose-700 font-semibold mb-8">
                Best decision ever! 😂. Now MARRY ME HEHEHE!
              </p>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="mb-6 w-48 h-48 mx-auto"
            >
              <Image
                src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXc1b2xpM2FiNG9vd3RzNzRycGVrMjl1MXBqZzNlaXJsNWgzYjZ1OCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/hxERQNWQudqSF1iDnr/giphy.gif"
                alt="celebration"
                width={1500}
                height={1500}
                unoptimized
                className="w-full h-full"
              />
            </motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            ></motion.div>
          </motion.div>
        ) : (
          // Proposal Screen
          <motion.div
            key="proposal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-10 max-w-2xl relative z-10"
          >
            {/* Header */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="space-y-6"
            >
              <div className="flex justify-center gap-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      rotate: i === 1 ? [0, 360] : [360, 0],
                      scale: i === 1 ? [1, 1.2, 1] : [1, 1.1, 1],
                    }}
                    transition={{
                      duration: i === 1 ? 2 : 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Heart
                      className={`${
                        i === 1
                          ? "w-20 h-20 fill-rose-500 text-rose-500"
                          : "w-14 h-14 fill-pink-500 text-pink-500"
                      } drop-shadow-xl`}
                    />
                  </motion.div>
                ))}
              </div>

              <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-600 bg-clip-text text-transparent">
                Will you be my Valentine?
              </h1>
            </motion.div>

            {/* Buttons */}
            <div className="relative min-h-[120px] flex flex-col md:flex-row items-center justify-center gap-6">
              {/* Yes Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYesClick}
                className="relative px-10 py-5 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 text-white font-bold rounded-2xl text-xl shadow-2xl hover:shadow-pink-500/50 transition-all z-10"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Heart className="w-6 h-6 fill-white" />
                  </motion.div>
                  <span>Yes! 💖</span>
                </div>

                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(236, 72, 153, 0)",
                      "0 0 30px 10px rgba(236, 72, 153, 0.3)",
                      "0 0 0 0 rgba(236, 72, 153, 0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.button>

              {/* No Button */}
              <motion.div
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative"
              >
                <motion.button
                  ref={noButtonRef}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoTouch}
                  onClick={handleOnClick}
                  whileHover={{ scale: 1.05 }}
                  animate={{ scale }}
                  className="relative px-10 py-5 bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold rounded-2xl text-xl shadow-xl transition-all"
                >
                  <div className="flex items-center gap-3">
                    <X className="w-6 h-6" />
                    <span>No 😢</span>
                  </div>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
