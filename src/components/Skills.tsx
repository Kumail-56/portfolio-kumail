import { Code2, Users } from 'lucide-react';

interface SkillBarProps {
  name: string;
  level: number;
}

function SkillBar({ name, level }: SkillBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-300">{name}</span>
        <span className="text-primary-400">{level}%</span>
      </div>
      <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

interface SoftSkillProps {
  name: string;
  icon: string;
}

function SoftSkill({ name }: SoftSkillProps) {
  return (
    <div className="glass-card rounded-xl p-4 text-center hover:border-primary-500/40 transition-all duration-300">
      <p className="text-white font-medium">{name}</p>
    </div>
  );
}

export default function Skills() {
  const technicalSkills = [
    { name: 'HTML & CSS', level: 85 },
    { name: 'C++', level: 75 },
    { name: 'Object-Oriented Programming', level: 80 },
    { name: 'Data Structures', level: 70 },
    { name: 'Digital Logic Design', level: 75 },
    { name: 'Problem Solving', level: 80 },
  ];

  const softSkills = [
    'Communication',
    'Team Collaboration',
    'Leadership',
    'Quick Learning',
  ];

  return (
    <section id="skills" className="py-20 bg-dark-900 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A combination of technical knowledge and soft skills that I'm continuously improving
            through learning and practice.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Technical Skills</h3>
            </div>

            <div className="space-y-6">
              {technicalSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Soft Skills</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((skill) => (
                <SoftSkill key={skill} name={skill} icon={skill} />
              ))}
            </div>

            {/* Additional Info Card */}
            <div className="mt-8 glass-card-dark rounded-xl p-6">
              <h4 className="text-white font-medium mb-3">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
