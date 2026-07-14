import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-800 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-600/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - About Content */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a Software Engineering student at Superior University, Lahore. I enjoy solving
              problems, learning new technologies, and developing web applications.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My goal is to gain practical industry experience and continuously improve my technical
              skills through projects and internships. I'm passionate about creating clean,
              efficient code and building user-friendly applications.
            </p>

            {/* Quick Info */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span>Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Calendar className="w-5 h-5 text-primary-400" />
                <span>Available for Internships</span>
              </div>
            </div>
          </div>

          {/* Right - Education Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="glass-card-dark rounded-2xl p-8 max-w-md w-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Superior University</h3>
                  <p className="text-primary-400 text-sm">Lahore, Pakistan</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm">Degree</p>
                  <p className="text-white font-medium">Bachelor of Software Engineering</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold gradient-text">3.59</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">CGPA</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-white">4.0</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Scale</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
