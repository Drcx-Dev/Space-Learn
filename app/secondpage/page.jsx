"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import planets from "../images/planet1.png";
import asteroids from "../images/asteroids.png";
import blackholes from "../images/blackholes.png";
import comets from "../images/comets.png";
import exoplanets from "../images/exoplanets.png";
import { ChevronRight } from "lucide-react";

export default function Secondpage() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const generatedStars = [...Array(100)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 2 + 1}px`,
      height: `${Math.random() * 2 + 1}px`,
      animationDuration: `${Math.random() * 2 + 0.5}s`,
    }));
    setStars(generatedStars);
  }, []);

  const cards = [
    { title: "Planets", image: planets },
    // { title: "Asteroids", image: asteroids },
    // { title: "Black Holes", image: blackholes },
    // { title: "Comets", image: comets },
    // { title: "Exoplanets", image: exoplanets },
  ];

  return (
    <section className="relative min-h-screen bg-black p-4 flex flex-col items-center gap-6">
      <div className="absolute inset-0 z-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute bg-white rounded-full twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.width,
              height: star.height,
              animationDuration: star.animationDuration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col gap-6 w-full max-w-3xl">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center bg-blue-950/70 border border-blue-800 shadow-md rounded-lg overflow-hidden min-h-[220px]"
          >
            <div className="w-full md:w-1/3 h-32 md:h-48 flex justify-center items-center">
              <Image
                src={card.image}
                alt={card.title}
                width={100}
                height={100}
                className="object-contain max-h-[120px] animate-spin-slow"
              />
            </div>

            <div className="w-full md:w-2/3 h-full flex flex-col justify-center items-center md:items-start p-4 text-center md:text-left">
              <h2 className="text-2xl sm:text-xl md:text-4xl text-white font-semibold mb-3">
                {card.title}
              </h2>

              <div className="flex gap-4 flex-wrap">
                <Link href={`/${card.title.toLowerCase().replace(" ", "-")}`}>
                  <button className="w-40 inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1e3a8a] px-4 py-2 text-sm sm:text-base font-medium text-white border-y border-white/50 transition hover:bg-[#1e40af]">
                    NEXT
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </Link>

                <button
                  onClick={() =>
                    (window.location.href = `/components/quiz/${card.title.toLowerCase()}`)
                  }
                  className="w-40 inline-flex cursor-pointer items-center gap-1 rounded-full bg-green-700 px-4 py-2 text-sm sm:text-base font-medium text-white border-y border-white/50 transition hover:bg-green-800"
                >
                  Take a Quiz
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
