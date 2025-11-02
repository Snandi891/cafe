import { useEffect } from "react";
import PropTypes from "prop-types";
import BezierEasing from "bezier-easing";

/* ------------------ Slides Data ------------------ */
const roadsterFloorImg =
  "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-floor.png";
const roadsterImg =
  "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/roadster-car.png";
const truckFloorImg =
  "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-floor.png";
const truckImg =
  "https://s3-us-west-2.amazonaws.com/s.cdpn.io/1780138/truck-car.png";

const slides = [
  {
    id: 1,
    name: "Model S",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et ",
    color: "#0047fd",
    imgFloorUrl: truckFloorImg,
    imgUrl: truckImg,
    topSpeed: 75,
    mph: 4.5,
    mileRange: 400,
    bckgHeight: 300,
    carShadowHeight: 300,
    shadowOpacity: 0.2,
  },
  {
    id: 2,
    name: "Model X",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    color: "#ee0101",
    imgFloorUrl: roadsterFloorImg,
    imgUrl: roadsterImg,
    topSpeed: 255,
    mph: 3,
    mileRange: 520,
    bckgHeight: 250,
    carShadowHeight: 0,
    shadowOpacity: 0.5,
  },
  {
    id: 3,
    name: "Model 3",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et ",
    color: "#0047fd",
    imgFloorUrl: truckFloorImg,
    imgUrl: truckImg,
    topSpeed: 55,
    mph: 6,
    mileRange: 550,
    bckgHeight: 300,
    carShadowHeight: 250,
    shadowOpacity: 0.2,
  },
  {
    id: 4,
    name: "Roadster",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    color: "#ee0101",
    imgFloorUrl: roadsterFloorImg,
    imgUrl: roadsterImg,
    topSpeed: 250,
    mph: 1.9,
    mileRange: 620,
    bckgHeight: 340,
    carShadowHeight: 150,
    shadowOpacity: 0.5,
  },
  {
    id: 5,
    name: "Semi truck",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    color: "#0047fd",
    imgFloorUrl: truckFloorImg,
    imgUrl: truckImg,
    topSpeed: 65,
    mph: 5,
    mileRange: 500,
    bckgHeight: 390,
    carShadowHeight: 400,
    shadowOpacity: 0.2,
  },
];

/* ------------------ Helper ------------------ */
const SetCSSVariables = (variables) => {
  const root = document.documentElement;
  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
};

/* ------------------ Components ------------------ */
const SlideAside = ({ slide }) => (
  <div className="slide-aside">
    <h2>{slide.name}</h2>
    <p>{slide.desc}</p>
    <ul>
      <li>
        <strong>{slide.topSpeed} mph</strong> Top speed
      </li>
      <li>
        <strong>{slide.mph} sec</strong> 0-60 mph
      </li>
      <li>
        <strong>{slide.mileRange} mi</strong> Range
      </li>
    </ul>
    <button>Order now</button>
  </div>
);

SlideAside.propTypes = {
  slide: PropTypes.object.isRequired,
};

/* ------------------ Main Slider ------------------ */
const Slider = () => {
  useEffect(() => {
    // initial CSS variables
    SetCSSVariables({
      bckgHeight: `${slides[0].bckgHeight}px`,
      carShadowHeight: `${slides[0].carShadowHeight}px`,
      shadowOpacity: slides[0].shadowOpacity,
      color: slides[0].color,
    });
  }, []);

  return (
    <div className="slider">
      {slides.map((slide) => (
        <div key={slide.id} className="slide">
          <SlideAside slide={slide} />
          <div className="slide-images">
            <img src={slide.imgFloorUrl} alt="floor" className="floor" />
            <img src={slide.imgUrl} alt={slide.name} className="car" />
          </div>
        </div>
      ))}
    </div>
  );
};

/* ------------------ Page ------------------ */
export default function Home() {
  return (
    <div>
      <header className="header">
        <h1>Tesla Hero Slider</h1>
      </header>
      <Slider />

      {/* Global CSS */}
      <style jsx global>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #111;
          color: #fff;
        }
        .header {
          padding: 2rem;
          text-align: center;
          background: #000;
        }
        .slider {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          padding: 2rem;
        }
        .slide {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #1a1a1a;
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        .slide-aside {
          max-width: 40%;
        }
        .slide-aside h2 {
          margin: 0;
          font-size: 2rem;
          color: var(--color, #fff);
        }
        .slide-aside p {
          margin: 1rem 0;
          line-height: 1.5;
        }
        .slide-aside ul {
          list-style: none;
          padding: 0;
          margin: 1rem 0;
        }
        .slide-aside ul li {
          margin-bottom: 0.5rem;
        }
        .slide-aside button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 8px;
          background: var(--color, #0047fd);
          color: #fff;
          cursor: pointer;
          transition: background 0.3s;
        }
        .slide-aside button:hover {
          background: #222;
        }
        .slide-images {
          position: relative;
          flex: 1;
          text-align: center;
        }
        .slide-images img.floor {
          width: 100%;
          max-width: 500px;
        }
        .slide-images img.car {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          max-width: 600px;
        }
      `}</style>
    </div>
  );
}
