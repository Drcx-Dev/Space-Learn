import Image from "next/image";
import Link from "next/link";
import logo from "../images/logo.png";

export default function Home() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        {[...Array(100)].map((_, i) => (
          <span
            key={i}
            className="absolute bg-white rounded-full twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              animationDuration: `${Math.random() * 2 + 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <Image
          src={logo}
          alt="Logo"
          width={250}
          height={150}
          className="mx-auto pl-2"
        />
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-6">
          Space Learn
        </h1>

        <Link href="/secondpage">
          <button className="mt-8 cursor-pointer flex items-center justify-center bg-white w-40 h-12 text-2xl md:text-3xl text-black hover:bg-gray-300 rounded-lg p-3 transition-transform duration-200 ease-in-out transform hover:scale-105 font-bold">
            Start <span className="ml-2 text-xl">&gt;</span>
          </button>
        </Link>
      </div>

      <footer className="w-full bg-gradient-to-t from-black via-transparent to-transparent text-white text-center py-4 pt-10">
        <p className="text-sm">
          © {new Date().getFullYear()} All rights reserved —{" "}
          <span className="font-bold">Hooli Team</span>
        </p>
      </footer>
    </section>
  );
}
