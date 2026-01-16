'use client';

import Link from "next/link";
import { FaCalendarAlt } from "react-icons/fa";
import Particles from "react-tsparticles";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center h-screen bg-black overflow-hidden">
      {/* Particules sombres */}
      <Particles
        className="absolute top-0 left-0 w-full h-full"
        options={{
          fpsLimit: 60,
          particles: {
            number: { value: 40 },
            color: { value: "#00ff85" }, // vert pour rappeler le bouton
            shape: { type: "circle" },
            opacity: { value: 0.2 },
            size: { value: { min: 1, max: 3 } },
            move: { enable: true, speed: 0.5, direction: "none", outModes: "bounce" },
            links: {
              enable: true,
              distance: 120,
              color: "#00ff85",
              opacity: 0.1,
              width: 1,
            },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: false },
            },
          },
        }}
      />

      {/* Contenu centré */}
      <div className="relative max-w-3xl px-6 text-center text-white z-10">
        {/* Badge */}
        <div className="inline-flex items-center justify-center bg-gray-900 border border-green-500 rounded-full px-4 py-1 mb-6 shadow-lg mx-auto">
          <span className="text-green-500 mr-2 text-sm font-medium">🔍</span>
          <span className="text-sm font-semibold uppercase">
            Créer un site web <span className="underline">vraiment</span> unique
          </span>
        </div>

        {/* Titre principal */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Votre site doit{" "}
          <span className="text-green-500">donner envie</span> de{" "}
          <span className="text-green-500">rester</span>, pas de{" "}
          <span className="line-through">revenir</span> en arrière.
        </h1>

        {/* Sous-titre / description */}
        <p className="text-gray-300 mb-8">
          Design moderne, SEO solide, suivi complet : on construit un site qui retient
          vos visiteurs et vous apporte des résultats.
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#rdv"
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            <FaCalendarAlt className="text-black text-lg" />
            Prendre RDV
          </Link>

          <Link
            href="#projects"
            className="flex items-center justify-center gap-2 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-semibold px-6 py-3 rounded-lg transition"
          >
            Découvrir nos projets
            <span className="ml-2">↓</span>
          </Link>
        </div>

        <p className="mt-4 text-gray-400 text-sm italic">Un petit click ?</p>
      </div>
    </section>
  );
}
