import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Heart, Terminal } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-zinc-900 bg-zinc-950/80 py-12 text-zinc-400">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2 text-sm font-mono text-zinc-300">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span>wfhubby.com // 100% Static & Google Cloud Backed</span>
            </div>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Hudzaifah Bin Muhammad Taufiq. Built with React, Vite & Tailwind.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono">
            <Link to="/" className="hover:text-emerald-400 transition-colors">
              AI Projects
            </Link>
            <Link to="/cooking" className="hover:text-amber-400 transition-colors">
              Cooking
            </Link>
            <Link to="/about" className="hover:text-indigo-400 transition-colors">
              About & FAQ
            </Link>
            <a
              href="https://github.com/WhiteHatHud"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:hudzaifah_taufiq@outlook.com"
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
