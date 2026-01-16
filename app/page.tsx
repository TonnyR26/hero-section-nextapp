'use client'; // Hero utilise ParticlesClient, donc il doit être Client Component

import Link from "next/link";
import { FaCalendarAlt } from "react-icons/fa";
import ParticlesClient from "./components/ParticlesComponent";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center h-screen bg-black overflow-hidden">
      {/* Particules */}
      <ParticlesClient />

      {/* Contenu centré */}
      <div className="relative max-w-3xl px-6 text-center text-white z-10">
        {/* Badge */}
       <div className="inline-flex items-center justify-center bg-white border border-green-500 rounded-full px-6 py-2 mb-6 shadow-xl mx-auto">
        <img
          src="/images/Logo_Bulle.png"
          alt="Recherche"
          className="w-5 h-5 mr-3"
        />

        <span className="text-sm font-semibold uppercase text-black">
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

        {/* Image flèche + texte “Un petit click ?” à côté */}
        <div className="px-20 flex flex-col animate-bounce">
          <img
            src="/images/Click.png" // ton image flèche + texte
            alt="Un petit click ?"
            className="w-32 h-auto"
          />
        </div>
      </div>
    </section>
  );
}
