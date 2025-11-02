import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Caffè Latte",
      price: "GH₵ 35.99",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
      big: "https://i.pinimg.com/1200x/2c/41/7f/2c417fd25c39ad1cbea7b166cf4f43b3.jpg",
      description:
        "Creamy espresso with steamed milk and a light layer of foam",
      theme: "amber",
    },
    {
      id: 2,
      name: "Black Iced Coffee",
      price: "GH₵ 15.99",
      img: "https://i.pinimg.com/1200x/c4/73/7e/c4737e013a673e196416210867f9b1f8.jpg",
      big: "https://i.pinimg.com/736x/22/5f/d3/225fd3aed19b39e3cefe08841e7e9483.jpg",
      description: "Chilled bold brew served over ice for a refreshing kick",
      theme: "blue",
    },
    {
      id: 3,
      name: "Coffee Mocha",
      price: "GH₵ 12.99",
      img: "https://i.pinimg.com/736x/c9/a3/f2/c9a3f2aebfa384a09f86274471f5c2ea.jpg",
      big: "https://i.pinimg.com/736x/3b/9a/ad/3b9aad2c6869efa616adee175c99e299.jpg",
      description: "Rich chocolate meets espresso in this decadent treat",
      theme: "brown",
    },
  ];

  const [activeProduct, setActiveProduct] = useState(products[0]);
  const [theme, setTheme] = useState(products[0].theme);
  const [positions, setPositions] = useState([]); // for floating beans (client-only)

  useEffect(() => {
    setTheme(activeProduct.theme);
  }, [activeProduct]);

  // Generate floating-bean positions once on client
  useEffect(() => {
    // run only in browser
    if (typeof window === "undefined") return;

    const generated = Array.from({ length: 8 }).map(() => ({
      yStart: Math.random() * 100 + 100, // start below
      yEnd: -(Math.random() * 100 + 100), // target above (negative)
      rotateTo: Math.random() * 360,
      fontSize: Math.random() * 20 + 10,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
      leftPercent: Math.random() * 100,
    }));

    setPositions(generated);
  }, []);

  const avatars = [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&q=80",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=80&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  ];

  // Theme color mapping
  const themeColors = {
    amber: {
      primary: "amber-700",
      light: "amber-100",
      medium: "amber-200",
      dark: "amber-800",
      text: "amber-700",
      gradient: "from-amber-50 via-white to-amber-100",
    },
    blue: {
      primary: "blue-700",
      light: "blue-100",
      medium: "blue-200",
      dark: "blue-800",
      text: "blue-700",
      gradient: "from-blue-50 via-white to-blue-100",
    },
    brown: {
      primary: "brown-700",
      light: "brown-100",
      medium: "brown-200",
      dark: "brown-800",
      text: "brown-700",
      gradient: "from-brown-50 via-white to-brown-100",
    },
  };

  const currentTheme = themeColors[theme] || themeColors.amber;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen font-sans bg-gradient-to-b ${currentTheme.gradient}`}
    >
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 md:px-12 py-16 items-center max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="space-y-8">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Discover Your Perfect
              <span className={`text-${currentTheme.primary} block`}>
                Coffee Blend
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-600 mb-8 text-lg max-w-lg leading-relaxed"
            >
              Life's too short for bland coffee. Discover brews crafted to
              <span className={`font-semibold text-${currentTheme.primary}`}>
                {" "}
                taste, feel, and savor
              </span>{" "}
              every sip.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-4 mb-8 flex-wrap"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`bg-${currentTheme.primary} hover:bg-${currentTheme.dark} text-white px-8 py-3.5 rounded-lg shadow-lg transition-all duration-300 font-medium flex items-center gap-2`}
              >
                Order Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`border border-${currentTheme.primary} text-${currentTheme.primary} px-8 py-3.5 rounded-lg hover:bg-${currentTheme.light} transition-all duration-300 shadow-sm font-medium flex items-center gap-2`}
              >
                Join Our Bean Club
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </motion.button>
            </motion.div>
          </div>

          {/* Avatars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex -space-x-3">
              {avatars.map((src, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                >
                  <Image
                    src={src}
                    width={44}
                    height={44}
                    className="rounded-full border-2 border-white shadow-md"
                    alt={`customer-${idx}`}
                  />
                </motion.div>
              ))}
            </div>
            <span className="text-sm text-gray-600 italic">
              Loved by{" "}
              <span className={`font-semibold text-${currentTheme.primary}`}>
                5,000+
              </span>{" "}
              coffee lovers!
            </span>
          </motion.div>

          {/* Best Selling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="font-semibold text-xl mb-6 text-gray-800 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 text-${currentTheme.primary}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Best Selling
            </h3>
            <div className="flex gap-6 overflow-x-auto pb-4">
              {products.map((p) => (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -8, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveProduct(p)}
                  className={`cursor-pointer text-center p-4 rounded-xl transition-all duration-300 transform min-w-[140px] ${
                    activeProduct.id === p.id
                      ? `bg-${currentTheme.light} shadow-lg border border-${currentTheme.medium} scale-105`
                      : "hover:bg-white border border-transparent"
                  }`}
                >
                  <motion.div
                    className="relative w-24 h-24 mx-auto mb-3"
                    whileHover={{ rotate: 5 }}
                  >
                    <Image
                      src={p.img}
                      fill
                      alt={p.name}
                      className="rounded-xl object-cover shadow-md"
                    />
                  </motion.div>
                  <p className="mt-2 font-semibold text-gray-800">{p.name}</p>
                  <p
                    className={`text-sm text-${currentTheme.primary} font-medium`}
                  >
                    {p.price}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Big Image */}
        <div className="flex justify-center lg:justify-end relative">
          <div className="relative w-full max-w-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30, rotate: 2 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={activeProduct.big}
                    alt={activeProduct.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Product Info Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 text-white"
                >
                  <h3 className="text-2xl font-bold mb-1">
                    {activeProduct.name}
                  </h3>
                  <p className={`text-${currentTheme.light} font-medium mb-2`}>
                    {activeProduct.price}
                  </p>
                  <p className="text-sm text-gray-100 opacity-90">
                    {activeProduct.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-4 bg-${currentTheme.primary} text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-${currentTheme.dark} transition-colors`}
                  >
                    Add to Cart
                  </motion.button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className={`absolute -z-10 top-6 -right-6 w-40 h-40 bg-${currentTheme.primary} rounded-full blur-xl`}
            ></motion.div>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className={`absolute -z-10 bottom-10 -left-6 w-32 h-32 bg-${currentTheme.primary} rounded-full blur-xl`}
            ></motion.div>
          </div>
        </div>
      </section>

      {/* Floating Coffee Beans (client-only positions) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        {positions.map((pos, idx) => (
          <motion.div
            key={idx}
            className={`absolute text-${currentTheme.primary} opacity-20`}
            initial={{ y: pos.yStart, rotate: 0 }}
            animate={{ y: pos.yEnd, rotate: pos.rotateTo }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
              delay: pos.delay,
            }}
            style={{
              left: `${pos.leftPercent}%`,
              fontSize: `${pos.fontSize}px`,
            }}
          >
            • {/* Coffee bean representation */}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
