// pages/index.js
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Head from "next/head";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Caffè Latte",
      price: "GH₵ 35.99",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
      big: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
      description: "Smooth espresso with steamed milk",
    },
    {
      id: 2,
      name: "Black Iced Coffee",
      price: "GH₵ 15.99",
      img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&q=80",
      big: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=830&q=80",
      description: "Cold brew with bold, refreshing notes",
    },
    {
      id: 3,
      name: "Coffee Mocha",
      price: "GH₵ 12.99",
      img: "https://images.unsplash.com/photo-1587314168485-3236c6d0b82d?w=400&q=80",
      big: "https://images.unsplash.com/photo-1587314168485-3236c6d0b82d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
      description: "Rich chocolate meets premium espresso",
    },
  ];

  const [activeProduct, setActiveProduct] = useState(products[0]);
  const [email, setEmail] = useState("");

  const avatars = [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&q=80",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=80&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  ];

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <>
      <Head>
        <title>Bean & Co | Premium Coffee Experience</title>
        <meta
          name="description"
          content="Experience premium coffee crafted with precision and passion at Bean & Co."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-100 font-sans">
        {/* Navigation */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <span className="text-amber-900 text-2xl mr-2">☕</span>
                <h1 className="font-serif text-2xl font-semibold text-gray-900">
                  Bean & Co
                </h1>
              </div>

              <nav className="hidden md:flex space-x-10">
                {["Home", "Menu", "Products", "Blog", "Reviews", "Contact"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#"
                      className="text-amber-800 font-medium hover:text-gray-900 relative nav-link"
                    >
                      {item}
                    </a>
                  )
                )}
              </nav>

              <div className="flex items-center space-x-4">
                <button className="hidden md:block text-amber-800 hover:text-gray-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
                <button className="hidden md:block text-amber-800 hover:text-gray-900">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </button>
                <button className="bg-amber-800 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-gray-900 transition-all duration-300">
                  Sign In
                </button>
                <button className="md:hidden text-amber-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="animate-fade-in-up"
            >
              <div className="inline-block mb-4 px-3 py-1 bg-amber-100 rounded-full text-amber-800 text-sm font-medium">
                <span className="mr-2">✨</span> Premium since 2005
              </div>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Savor the <span className="text-amber-700">Artistry</span> in
                Every Cup
              </h2>

              <p className="text-lg text-amber-800 mb-10 max-w-lg leading-relaxed">
                Experience coffee crafted with precision and passion. Each blend
                tells a story of exceptional quality and rich flavors that
                awaken your senses and elevate your day.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-amber-800 text-white px-8 py-4 rounded-lg font-medium hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center">
                  <span>Explore Our Blends</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <button className="border-2 border-amber-800 text-gray-900 px-8 py-4 rounded-lg font-medium hover:bg-amber-800 hover:text-white transition-all duration-300 shadow-sm">
                  Discover Subscription
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center mb-14">
                <div className="flex -space-x-4 mr-4">
                  {avatars.map((src, idx) => (
                    <div
                      key={idx}
                      className="w-12 h-12 rounded-full border-2 border-white bg-gray-300 shadow-inner overflow-hidden"
                    >
                      <Image
                        src={src}
                        width={48}
                        height={48}
                        alt={`Customer ${idx + 1}`}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-sm text-amber-800">
                  <p className="font-semibold">
                    Loved by 15,000+ coffee enthusiasts
                  </p>
                  <p>Rated 4.9/5 from 2,500+ reviews</p>
                </div>
              </div>

              {/* Featured In */}
              <div>
                <p className="text-sm uppercase tracking-wider text-amber-800 mb-4 font-medium">
                  Featured In
                </p>
                <div className="flex flex-wrap gap-6 items-center opacity-70">
                  <div className="h-6 w-16 bg-amber-800 rounded"></div>
                  <div className="h-8 w-20 bg-amber-800 rounded"></div>
                  <div className="h-5 w-24 bg-amber-800 rounded"></div>
                  <div className="h-6 w-16 bg-amber-800 rounded"></div>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Product Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative animate-fade-in"
            >
              <div className="absolute -top-6 -right-6 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform transition-all duration-500 hover:shadow-2xl">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-gray-900">
                      {activeProduct.name}
                    </h3>
                    <p className="text-amber-800">
                      {activeProduct.description}
                    </p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>

                <div className="relative h-96 rounded-2xl overflow-hidden mb-6">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent z-10"></div>
                  <Image
                    src={activeProduct.big}
                    alt={activeProduct.name}
                    fill
                    className="object-cover transform transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-amber-800">Starting at</p>
                    <p className="font-serif text-2xl font-semibold text-gray-900">
                      {activeProduct.price}
                    </p>
                  </div>
                  <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-800 transition-all duration-300 flex items-center">
                    <span>Customize Order</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 ml-2"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Coffee Selection Section */}
        <section className="bg-white py-16 border-t border-amber-200">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Signature Creations
              </h2>
              <p className="text-amber-800 max-w-2xl mx-auto">
                Discover our carefully curated selection of premium coffee
                blends, each with its own unique character and story.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="product-card bg-white rounded-2xl overflow-hidden shadow-lg border border-amber-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={product.img}
                      alt={product.name}
                      fill
                      className="object-cover transform transition duration-700 hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-xl font-semibold text-gray-900">
                        {product.name}
                      </h3>
                      {product.id === 1 && (
                        <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs font-medium">
                          Bestseller
                        </span>
                      )}
                    </div>
                    <p className="text-amber-800 text-sm mb-4">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-xl font-semibold text-gray-900">
                        {product.price}
                      </span>
                      <button
                        onClick={() => setActiveProduct(product)}
                        className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-800 transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="border-2 border-amber-800 text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-amber-800 hover:text-white transition-all duration-300 inline-flex items-center">
                View Full Menu
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                Join Our Coffee Community
              </h2>
              <p className="text-amber-100 mb-10 max-w-2xl mx-auto">
                Subscribe to our newsletter and be the first to know about new
                blends, exclusive offers, and coffee brewing tips.
              </p>

              <form
                onSubmit={handleEmailSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-5 py-3 rounded-lg bg-white/10 border border-amber-200/20 focus:border-amber-200/40 focus:outline-none focus:ring-2 focus:ring-amber-200/30 text-white placeholder-amber-100/70"
                  required
                />
                <button
                  type="submit"
                  className="bg-amber-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </form>

              <p className="text-amber-100/50 text-xs mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-amber-50 py-12 border-t border-amber-200">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center mb-6">
                  <span className="text-amber-800 text-2xl mr-2">☕</span>
                  <h3 className="font-serif text-xl font-semibold text-gray-900">
                    Bean & Co
                  </h3>
                </div>
                <p className="text-amber-800 text-sm mb-6">
                  Crafting exceptional coffee experiences since 2005. Each cup
                  tells our story of passion and dedication.
                </p>
                <div className="flex space-x-4">
                  {/* Social media icons would go here */}
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-gray-900 mb-6">
                  Explore
                </h4>
                <ul className="space-y-3">
                  {[
                    "Our Story",
                    "Coffee Blends",
                    "Brewing Guides",
                    "Sustainability",
                    "Wholesale",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-amber-800 hover:text-gray-900 text-sm"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-gray-900 mb-6">
                  Support
                </h4>
                <ul className="space-y-3">
                  {[
                    "Contact Us",
                    "FAQ",
                    "Shipping & Returns",
                    "Track Order",
                    "Gift Cards",
                  ].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-amber-800 hover:text-gray-900 text-sm"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-gray-900 mb-6">
                  Contact
                </h4>
                <address className="text-amber-800 text-sm not-italic mb-6">
                  123 Coffee Lane
                  <br />
                  Accra, Ghana
                  <br />
                  <a
                    href="mailto:info@beanandco.com"
                    className="hover:text-gray-900"
                  >
                    info@beanandco.com
                  </a>
                  <br />
                  <a href="tel:+233123456789" className="hover:text-gray-900">
                    +233 123 456 789
                  </a>
                </address>
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 mr-2 text-amber-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-amber-800 text-sm">
                    Find a store near you
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-amber-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-amber-800 text-sm">
                © 2023 Bean & Co. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a
                  href="#"
                  className="text-amber-800 hover:text-gray-900 text-sm"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-amber-800 hover:text-gray-900 text-sm"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-amber-800 hover:text-gray-900 text-sm"
                >
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap");

        body {
          font-family: "Inter", sans-serif;
          color: #0d0a0b;
          overflow-x: hidden;
        }

        .font-serif {
          font-family: "Playfair Display", serif;
        }

        .hero-pattern {
          background-color: #f9f7f4;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a67b5b' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .product-card {
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .nav-link {
          position: relative;
        }

        .nav-link:after {
          content: "";
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #a67b5b;
          transition: width 0.3s ease;
        }

        .nav-link:hover:after {
          width: 100%;
        }
      `}</style>
    </>
  );
}
