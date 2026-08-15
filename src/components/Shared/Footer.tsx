import { Github, Mail } from "lucide-react";
import Link from "next/link";
import TransitionLink from "../Preloader/TransitionLink";
import React from "react";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 bg-[#020617] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <TransitionLink href="/" className="text-xl font-bold">
                <span className="text-white">Dev</span>
                <span className="text-[#6c2bd9]">Bappy</span>
              </TransitionLink>
              <p className="text-sm text-slate-400">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>

            <div className="flex gap-6">
              <Link
                href="#"
                className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
              >
                <Github size={20} />
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
              >
                <FaLinkedin size={20} />
              </Link>
              <Link
                href="mailto:contact@example.com"
                className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
              >
                <Mail size={20} />
              </Link>
            </div>

            <div className="flex gap-6 text-sm">
              <Link
                href="#"
                className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-[#6c2bd9] transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
