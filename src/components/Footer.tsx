import { Heart, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-dark-800 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div>
            <a href="#home" className="text-xl font-bold">
              <span className="gradient-text">Kumail</span>
            </a>
            <p className="text-gray-500 text-sm mt-2">
              Software Engineering Student & Full Stack Aspirant
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-end gap-4">
            <a
              href="https://www.linkedin.com/in/kumailwajid56"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-gray-400 hover:text-primary-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:kumailwajid822@gmail.com"
              className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-gray-400 hover:text-primary-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Kumail Abbas. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500" /> in Lahore, Pakistan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
