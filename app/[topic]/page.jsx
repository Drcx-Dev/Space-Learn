"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import merkur from "../images/merkur.png";
import earth from "../images/earth.png";
import mars from "../images/mars.png";
import neptun from "../images/neptun.png";
import saturn from "../images/saturn.png";
import upiter from "../images/upiter.png";
import uran from "../images/uran.png";
import venera from "../images/venera.png";

const data = {
  planets: [
    {
      name: "Mercury",
      image: merkur,
      facts: [
        "Mercury is the smallest planet in our solar system and nearest to the Sun.",
        "From the surface of Mercury, the Sun appears more than three times as large as it does from Earth.",
        "Surface temperatures can reach up to 800°F (430°C) during the day and drop to -290°F (-180°C) at night.",
        "Mercury completes an orbit around the Sun every 88 days, making it the fastest planet.",
        "One rotation of Mercury takes 59 Earth days.",
        "A single day-night cycle on Mercury equals 176 Earth days.",
        "Mercury has no moons or rings.",
        "It formed about 4.5 billion years ago from swirling gas and dust.",
        "Mercury's magnetic field is offset relative to its equator.",
      ],
    },
    {
      name: "Venus",
      image: venera,
      facts: [
        "Venus is the second planet from the Sun and Earth’s closest neighbor.",
        "It’s the hottest planet in the solar system.",
        "Venus spins slowly in the opposite direction from most planets.",
        "Named after the Roman goddess of love and beauty.",
        "At cloud tops, winds reach speeds of 224 mph (360 kph).",
        "Orbits the Sun at 0.72 astronomical units.",
        "A day on Venus lasts 243 Earth days, longer than its year of 225 Earth days.",
        "It has no moons, but one quasi-satellite named Zoozve.",
        "Atmosphere mostly carbon dioxide with sulfuric acid clouds.",
      ],
    },
    {
      name: "Earth",
      image: earth,
      facts: [
        "Earth is the third planet from the Sun and the only planet with liquid water.",
        "71% of Earth’s surface is covered by water.",
        "Atmosphere is 78% nitrogen, 21% oxygen, and trace gases.",
        "Magnetic field protects Earth from harmful solar radiation.",
        "Distance from Sun: 93 million miles (150 million km).",
        "One day lasts 23.9 hours; one year lasts 365.25 days.",
        "Earth has one moon which stabilizes its tilt and climate.",
        "Interior has four layers: inner core, outer core, mantle, crust.",
        "Most volcanoes are underwater.",
      ],
    },
    {
      name: "Mars",
      image: mars,
      facts: [
        "Mars is the 'Red Planet' due to iron oxide on its surface.",
        "Has two moons: Phobos and Deimos.",
        "Olympus Mons is the tallest volcano in the solar system.",
        "Thin atmosphere mostly carbon dioxide.",
        "Rotation period is 24.6 hours, similar to Earth.",
        "Mars year lasts 687 Earth days.",
        "Phobos is slowly moving toward Mars and may crash in ~50 million years.",
        "Surface features include Valles Marineris canyon and possible ancient riverbeds.",
        "Water exists mostly as ice at poles or briny flows.",
      ],
    },
    {
      name: "Jupiter",
      image: upiter,
      facts: [
        "Jupiter is the largest planet in our solar system.",
        "Radius: 43,440.7 miles (69,911 km).",
        "Shortest day: 9.9 hours.",
        "Year lasts ~12 Earth years.",
        "95 moons, including Galilean moons: Io, Europa, Ganymede, Callisto.",
        "Great Red Spot is a storm larger than Earth lasting 300+ years.",
        "Atmosphere: hydrogen and helium.",
        "Rings discovered in 1979, composed of dark particles.",
        "Magnetosphere is massive, creating spectacular auroras.",
      ],
    },
    {
      name: "Saturn",
      image: saturn,
      facts: [
        "Saturn is the sixth planet from the Sun and second-largest.",
        "Named for Roman god of agriculture and wealth.",
        "Equatorial diameter: 74,897 miles (120,500 km).",
        "One day lasts 10.7 hours.",
        "Year lasts about 29.4 Earth years.",
        "146 moons, largest is Titan.",
        "Rings likely pieces of comets, asteroids, or moons.",
        "Density less than water.",
        "North pole has a hexagonal jet stream.",
      ],
    },
    {
      name: "Uranus",
      image: uran,
      facts: [
        "Uranus spins sideways with axial tilt of 98°.",
        "First planet discovered with telescope in 1781 by William Herschel.",
        "Named after Greek god of the sky.",
        "Four times wider than Earth.",
        "Day lasts about 17 hours.",
        "28 moons named after Shakespeare/Pope characters.",
        "Two sets of rings, some colored.",
        "Mostly made of icy fluids, no solid surface.",
        "Winds reach 560 mph (900 km/h).",
      ],
    },
    {
      name: "Neptune",
      image: neptun,
      facts: [
        "Neptune is the eighth planet, farthest from the Sun.",
        "First located through mathematical predictions.",
        "Four times wider than Earth.",
        "Year lasts 165 Earth years.",
        "16 moons, largest is Triton with retrograde orbit.",
        "At least five rings with arcs of material.",
        "Atmosphere mostly hydrogen, helium, methane.",
        "Fastest winds in the solar system: 1,200+ mph.",
        "No solid surface; magnetic field 27× stronger than Earth’s.",
      ],
    },
  ],
};

export default function TopicPage() {
  const params = useParams();
  const topic = params?.topic || "planets";
  const [index, setIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    setStars(
      [...Array(100)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 2 + 1}px`,
        duration: `${Math.random() * 2 + 0.5}s`,
      }))
    );
  }, []);

  const items = data[topic];
  const item = items[index];

  return (
    <section
      className={`relative min-h-screen bg-black text-white p-4 flex flex-col items-center transition-all duration-300 ${
        showModal ? "backdrop-blur-md" : ""
      }`}
    >
      <div className="absolute inset-0 z-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute bg-white rounded-full twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <h1 className="text-4xl font-bold mb-4 z-10 relative">{item.name}</h1>

      <div className="flex flex-col items-center gap-4 z-10 relative">
        <div className="flex justify-center items-center max-w-full">
          <Image
            src={item.image}
            alt={item.name}
            className="w-[90vw] max-w-[350px] h-auto object-contain animate-planet-rotate"
            width={350}
            height={350}
          />
        </div>

        <div className="flex gap-6 mt-4">
          <button
            onClick={() => setIndex((index - 1 + items.length) % items.length)}
            className="px-4 py-2 hover:bg-blue-800 cursor-pointer"
          >
            ◀
          </button>
          <button
            onClick={() => setIndex((index + 1) % items.length)}
            className="px-4 py-2 rounded hover:bg-blue-800 cursor-pointer"
          >
            ▶
          </button>
        </div>
      </div>

      <div className="mt-6 max-w-lg text-center z-10 relative">
        <h2 className="text-2xl font-semibold">{item.name}</h2>
        <ul className="list-disc list-inside">
          <li>{item.facts[0]}</li>
        </ul>

        <button
          onClick={() => setShowModal(true)}
          className="w-40 inline-flex cursor-pointer items-center mt-10 gap-1 rounded-full bg-[#1e3a8a] px-4 py-2 text-sm sm:text-base font-medium text-white border-y border-white/50 transition hover:bg-[#1e40af]"
        >
          Discover More
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 transition-all">
          <div className="bg-blue-800 text-white p-6 rounded-lg max-w-md relative shadow-lg shadow-blue-900/40">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-white text-xl font-bold hover:text-gray-300 cursor-pointer"
            >
              ✖
            </button>

            <h3 className="text-xl font-bold mb-4">{item.name} — Full Facts</h3>
            <ul className="list-disc list-inside mb-4">
              {item.facts.map((fact, i) => (
                <li key={i}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes planet-rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-planet-rotate {
          animation: planet-rotate 85s linear infinite;
        }
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.8;
          }
          50% {
            opacity: 0.2;
          }
        }
        .twinkle {
          animation: twinkle infinite ease-in-out alternate;
        }
      `}</style>
    </section>
  );
}
