import React from 'react'
import { useNavigate } from 'react-router-dom'
import RotatingText from '../components/RotationText'
import brondy from '../images/brond.jpg'

function About() {
  const navigate = useNavigate()

  const skills = [
    { name: 'React.js', level: '95%', category: 'Frontend' },
    { name: 'Node.js', level: '90%', category: 'Backend' },
    { name: 'MongoDB', level: '88%', category: 'Database' },
    { name: 'Express.js', level: '92%', category: 'Backend' },
    { name: 'React Native', level: '85%', category: 'Mobile' },
    { name: 'Java', level: '80%', category: 'Backend' },
    { name: 'WordPress', level: '95%', category: 'CMS' },
    { name: 'Tailwind CSS', level: '98%', category: 'Frontend' },
    { name: 'PostgreSQL', level: '82%', category: 'Database' },
    { name: 'Docker', level: '75%', category: 'DevOps' },
    { name: 'AWS', level: '70%', category: 'Cloud' },
    { name: 'Git/GitHub', level: '95%', category: 'Tools' }
  ]

  const experiences = [
    {
      year: '2024 - Present',
      title: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of scalable web applications using MERN stack. Mentoring junior developers and implementing best practices.'
    },
    {
      year: '2022 - 2024',
      title: 'Full-Stack Developer',
      company: 'Digital Solutions Ltd.',
      description: 'Developed and maintained multiple client projects using React, Node.js, and MongoDB. Collaborated with design team to implement responsive UIs.'
    },
    {
      year: '2020 - 2022',
      title: 'Frontend Developer',
      company: 'Creative Web Agency',
      description: 'Specialized in creating interactive user interfaces with React and modern CSS frameworks. Focused on performance optimization and accessibility.'
    },
    {
      year: '2019 - 2020',
      title: 'Junior Developer',
      company: 'StartUp Hub',
      description: 'Started career building WordPress websites and learning modern web development technologies. Gained experience in PHP, JavaScript, and MySQL.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#4c1d95] pt-24 pb-20">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <p className="text-purple-400 text-lg mb-4 font-semibold">Get to know me</p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Me</span>
            </h1>
            <div className="mb-8">
              <RotatingText
                texts={['Full-Stack Developer', 'Problem Solver', 'Creative Thinker', 'Team Leader']}
                mainClassName="px-3 py-2 bg-purple-500/20 text-cyan-400 overflow-hidden rounded-lg text-2xl md:text-3xl font-bold"
                staggerFrom="last"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-120%' }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-1"
                transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                rotationInterval={2500}
              />
            </div>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              I'm Engr. Brondy Kamgang, a passionate developer with over 5 years of experience 
              creating innovative digital solutions. I specialize in building robust web applications 
              and mobile apps that drive business growth and enhance user experiences.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => navigate('/contact')}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                Get in Touch
              </button>
              <button 
                onClick={() => navigate('/services')}
                className="px-8 py-3 border-2 border-purple-500 text-purple-400 rounded-lg font-semibold hover:bg-purple-500/10 transition-colors duration-300"
              >
                View Services
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/20">
                <img 
                  src={brondy} 
                  alt="Brondy Kamgang" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-purple-600 to-cyan-600 p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-bold text-white">5+</p>
                <p className="text-purple-200">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '50+', label: 'Projects Completed', icon: '🚀' },
            { number: '30+', label: 'Happy Clients', icon: '😊' },
            { number: '5+', label: 'Years Experience', icon: '⚡' },
            { number: '24/7', label: 'Support Available', icon: '💪' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                {stat.number}
              </p>
              <p className="text-gray-400 mt-2">{stat.label}</p>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Skills</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Proficient in modern technologies and frameworks that power today's digital landscape
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="relative p-6 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  <p className="text-sm text-gray-400">{skill.category}</p>
                </div>
                <span className="text-2xl font-bold text-cyan-400">{skill.level}</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: skill.level }}
                />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Journey</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A timeline of my professional growth and achievements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-purple-500/30 last:pb-0"
            >
              <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full transform -translate-x-1/2 mt-2" />
              <div className="p-6 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm mb-3">
                  {exp.year}
                </span>
                <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                <p className="text-cyan-400 font-semibold mb-3">{exp.company}</p>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About