import { useState } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-black text-white flex items-center justify-between relative h-16 px-6">
      <div className="flex items-center gap-2">
        <img
          src="./public/assets/insights-logo.png"
          alt="Logo"
          className="h-10 w-10  hover:cursor-pointer transition-transform duration-300 ease-out hover:scale-105"
        />
        <img
          src="./public/assets/logo-maven.png"
          alt="MavenMagnet"
          className="h-8 hover:cursor-pointer transition-transform duration-300 ease-out hover:scale-105"
        />
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bg-zinc-800 h-full flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-sm sm:text-base md:text-lg font-bold">
            EV Category Exploration
          </h2>
          <p className="text-xs sm:text-sm md:text-base font-bold">
            Global | 2022–2023
          </p>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-6">
        <button className="flex items-center rounded overflow-hidden shadow-md hover:cursor-pointer">
          <span className="bg-white text-orange-500 font-semibold px-3 py-1 hover:bg-zinc-300">
            ASK
          </span>
          <span className="bg-sky-300 text-white font-bold px-2 py-1 hover:bg-sky-400">
            IA
          </span>
        </button>

        <button className="flex items-center gap-1 font-bold hover:underline hover:cursor-pointer transition-transform duration-300 ease-out hover:scale-105">
          <ArrowDownToLine className="text-lg" /> Export to PowerPoint
        </button>

        <button className="font-bold hover:underline hover:cursor-pointer transition-transform duration-300 ease-out hover:scale-105">
          Tutorial
        </button>

        <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center hover:bg-zinc-400">
          <span className="font-semibold text-zinc-600 hover:font-bold hover:cursor-pointer ">
            M
          </span>
        </div>
      </div>

      <div className="lg:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-16 right-0 w-56 bg-zinc-900 text-white flex flex-col items-start shadow-lg rounded p-4 space-y-4 lg:hidden">
          <button className="flex items-center rounded overflow-hidden shadow-md">
            <span className="bg-white text-orange-500 font-semibold px-3 py-1">
              ASK
            </span>
            <span className="bg-sky-300 text-white font-bold px-2 py-1">
              IA
            </span>
          </button>

          <button className="flex items-center gap-1 font-bold hover:underline">
            <ArrowDownToLine /> Export to PowerPoint
          </button>

          <button className="font-bold hover:underline">Tutorial</button>

          <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center">
            <span className="font-semibold text-zinc-600">M</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
