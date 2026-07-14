import { useState, useEffect, useRef } from 'react';
import { Linkedin, Mail, Download, Send } from 'lucide-react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      setMousePosition({ x: x * 12, y: -y * 12 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const techIcons = [
    { name: 'HTML', color: '#e34f26' },
    { name: 'CSS', color: '#1572b6' },
    { name: 'JS', color: '#f7df1e' },
    { name: 'React', color: '#61dafb' },
    { name: 'C++', color: '#00599c' },
  ];

  return (
    <>
    <div id="home" className="min-h-screen bg-dark-900 relative overflow-hidden flex items-center pt-16">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl glow-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-600/15 rounded-full blur-3xl glow-orb-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-400/10 rounded-full blur-3xl glow-orb-slow" />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">
          {/* LEFT SIDE - Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary-500/30 bg-primary-500/5">
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              <span className="text-primary-300 text-sm font-medium tracking-wide">
                Available for Internships
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Hi, I'm{' '}
                <span className="gradient-text text-shadow-glow">Kumail Abbas</span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-light">
                Software Engineering Student{' '}
                <span className="text-primary-400">|</span>{' '}
                <span className="text-gray-200">Full Stack Aspirant</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Passionate Software Engineering student at Superior University with a CGPA of{' '}
              <span className="text-primary-400 font-semibold">3.59/4.0</span>. Interested in Web
              Development, Artificial Intelligence, and Software Engineering. Currently building
              projects and improving practical development skills.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="btn-primary inline-flex items-center justify-center gap-2 group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                download
                className="btn-secondary inline-flex items-center justify-center gap-2 group"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <span className="text-gray-500 text-sm">Connect:</span>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/kumailwajid56"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 hover:-translate-y-1"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:kumailwajid822@gmail.com"
                  className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 hover:-translate-y-1"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - 3D Glass Card */}
          <div
            className={`perspective-1000 flex items-center justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
          >
            <div
              ref={cardRef}
              className="relative preserve-3d transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
              }}
            >
              {/* Card Shadow / Glow Underneath */}
              <div className="absolute inset-0 bg-primary-500/20 blur-3xl transform scale-150 translate-y-10 animate-pulse" />

              {/* Main 3D Card */}
              <div className="relative w-[320px] sm:w-[380px] h-[420px] sm:h-[480px] rounded-3xl glass-card-dark shadow-2xl animate-3d-float">
                {/* Card Face Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Top Section - Avatar & Name */}
                  <div className="space-y-6">
                    {/* Avatar Placeholder */}
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-primary-500/30">
                      KA
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-semibold text-white">Kumail Abbas</h3>
                      <p className="text-primary-400 text-sm tracking-wider uppercase">
                        Software Engineering Student
                      </p>
                    </div>

                    {/* Decorative Line */}
                    <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full" />
                  </div>

                  {/* Middle Section - Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-card rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-white">3.59</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">CGPA</p>
                    </div>
                    <div className="glass-card rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-white">3+</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Projects</p>
                    </div>
                  </div>

                  {/* Bottom Section - Tech Stack */}
                  <div className="space-y-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Learning</p>
                    <div className="flex flex-wrap gap-2">
                      {techIcons.map((tech) => (
                        <span
                          key={tech.name}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-white glass-card hover:border-primary-500/40 transition-all duration-300"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Edge Glow Effect */}
                <div className="absolute inset-0 rounded-3xl border border-white/10 pointer-events-none" />
                <div className="absolute -inset-px rounded-3xl border border-primary-500/20 pointer-events-none opacity-50" />
              </div>

              {/* Floating Particles */}
              <div className="absolute -top-4 -right-4 w-3 h-3 bg-primary-400 rounded-full animate-float opacity-60" />
              <div className="absolute -bottom-2 -left-6 w-2 h-2 bg-primary-300 rounded-full animate-float-slow opacity-40" />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-primary-500/30 rounded-full animate-float blur-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-2 text-gray-500 animate-bounce cursor-pointer hover:text-primary-400 transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary-400 rounded-full animate-pulse" />
          </div>
        </a>
      </div>
    </div>
    </>
  );
}
