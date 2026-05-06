import React from 'react'
import { useNavigate } from 'react-router-dom'
import { HomeIcon } from '@heroicons/react/24/solid'
import RotatingText from './components/RotationText'

import ProjectCard from './components/projectCard'
import coderReverse from './images/coder-reverse.jpg'
import brondy from './images/brond.jpg'
import genesisImg from './images/genesis.png'
import aiImg from './images/ai.png'
import gaetanImg from './images/gaetan.png'
import laureImg from './images/laure.png'

function Home() {
  const navigate = useNavigate()

  const projectCategories = [
    {
      title: 'FULL STACK PROJECTS',
      description: 'Modern full stack applications built with MERN and production-ready deployment.',
      projects: [
        {
          name: 'Genesis',
          description: 'A crowdfunding platform for startups and entrepreneurs to raise capital, connect with investors, and bring innovative ideas to life.',
          stack: 'MERN Stack',
          image: genesisImg,
          projectLink: 'https://genesis-project-8crgfoyyy-brondy480s-projects.vercel.app/',
          codeLink: '',
          languages: ['React', 'Node', 'Express', 'MongoDB', 'Docker']
        },
        {
          name: 'AI Recruiter System',
          description: 'AI-powered recruitment platform that streamlines hiring with intelligent candidate matching and automated screening.',
          stack: 'MERN Stack',
          image: aiImg,
          projectLink: 'https://ai-recruiter-rosy.vercel.app/',
          codeLink: '',
          languages: ['React', 'Node', 'Express', 'MongoDB']
        },
        {
          name: 'Gaetan Feed',
          description: 'A personalized news aggregator delivering curated content based on user preferences and intelligent discovery.',
          stack: 'MERN Stack',
          image: gaetanImg,
          projectLink: 'https://gaetan-feed.vercel.app/',
          codeLink: '',
          languages: ['React', 'Node', 'Express', 'MongoDB']
        }
      ]
    },
    {
      title: 'UX/UI PROJECTS',
      description: 'Design-focused work with user interfaces, prototypes, and visual experiences.',
      projects: []
    },
    {
      title: 'WORDPRESS PROJECTS',
      description: 'Custom WordPress websites, themes, landing pages, and CMS-driven solutions.',
      projects: [
        {
          name: 'Laure Joys',
          description: 'An elegant online shop built with WordPress, featuring a modern design and seamless e-commerce functionality for premium products.',
          stack: 'WordPress',
          image: laureImg,
          projectLink: 'https://laurejoys.com/',
          codeLink: '',
          languages: ['WordPress', 'PHP', 'WooCommerce']
        }
      ]
    }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#4c1d95]'>
      {/* Hero Section */}
      <section className='relative overflow-hidden h-screen flex items-center justify-center'
        style={{ backgroundImage: `url(${coderReverse})` }}>
        {/* Semi-Transparent Purple Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/70 via-violet-900/60 to-violet-900/70 backdrop-blur-sm" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <p className='text-purple-400 text-lg mb-4 font-semibold tracking-wide uppercase'>
                Welcome to my portfolio
              </p>

              <h1 className='text-5xl md:text-7xl font-bold mb-6'>
                <span className='text-white'>Creative</span>
                <br />
                <RotatingText
                  texts={['MERN Stack', 'React Native', 'Java', 'WordPress']}
                  mainClassName="px-2 sm:px-3 md:px-4 bg-purple-500/20 text-cyan-400 overflow-hidden py-1 sm:py-2 md:py-3 rounded-lg text-4xl md:text-6xl font-bold"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-1 md:pb-2"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2500}
                />
                <span className='text-blue-400'>Developer</span>
              </h1>

              <p className='text-xl md:text-2xl text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed'>
                Crafting exceptional digital experiences through innovative web development,
                mobile applications, and stunning visual designs that drive business success.
              </p>

              <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8'>
                <button className='px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2'>
                  Download CV
                  <HomeIcon className="h-5 w-5 text-white" />
                </button>
                <button
                  onClick={() => navigate('/services')}
                  className='px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-lg font-semibold hover:bg-purple-500/10 transition-colors duration-300'
                >
                  View Services
                </button>
              </div>

              {/* Social Links */}
              <div className='flex gap-4 justify-center lg:justify-start'>
                {['GitHub', 'LinkedIn', 'Twitter', 'Dribbble'].map((social, index) => (
                  <button
                    key={index}
                    className='w-12 h-12 bg-white/10 backdrop-blur-lg rounded-full text-white font-semibold hover:bg-purple-500/50 transition-colors duration-300 flex items-center justify-center'
                  >
                    {social[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Content - Profile */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/20">
                  <img
                    src={brondy}
                    alt="Brondy Kamgang"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-white font-bold text-xl">5+</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-white font-bold text-xl">50+</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-center mt-6 text-white">
                  Engr. Brondy Kamgang
                </h2>
                <p className="text-purple-400 text-center">Junior Full-Stack Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className='w-full py-20 bg-violet-900/50'>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-purple-400 text-lg mb-4 font-semibold">Get to know me</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Me</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Passionate developer and designer with expertise across multiple technologies,
              creating innovative solutions that bridge the gap between functionality and aesthetics.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Journey */}
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                With over 2 years of experience in full-stack development and design, I specialize
                in creating comprehensive digital solutions. From concept to deployment, I handle
                every aspect of the development process with precision and creativity.
              </p>
              <p className="text-gray-300 leading-relaxed">
                My expertise spans across modern web technologies, mobile app development, content
                management systems, and visual design, allowing me to deliver end-to-end solutions
                that exceed client expectations.
              </p>
            </div>

            {/* Right - Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '30+', label: 'Projects Completed' },
                { number: '30+', label: 'Happy Clients' },
                { number: '2+', label: 'Years Experience' },
                { number: '24/7', label: 'Support Available' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group"
                >
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                    {stat.number}
                  </p>
                  <p className="text-gray-400 mt-2">{stat.label}</p>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className='w-full py-20 bg-violet-950/50'>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-purple-400 text-lg mb-4 font-semibold">What I know</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Technologies</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Proficient in modern technologies and frameworks that power today's digital landscape
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'React.js', icon: '⚛️' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'MongoDB', icon: '🍃' },
              { name: 'Express.js', icon: '🚂' },
              { name: 'React Native', icon: '📱' },
              { name: 'Java', icon: '☕' },
              { name: 'WordPress', icon: '🌐' },
              { name: 'Tailwind CSS', icon: '🎨' },
              { name: 'PostgreSQL', icon: '🐘' },
              { name: 'Docker', icon: '🐳' },
              { name: 'AWS', icon: '☁️' },
              { name: 'Git', icon: '📦' }
            ].map((skill, index) => (
              <div
                key={index}
                className="relative p-6 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 group text-center"
              >
                <span className="text-4xl mb-3 block">{skill.icon}</span>
                <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className='w-full py-20 bg-violet-900/50'>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-purple-400 text-lg mb-4 font-semibold">My Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#bd86fc] via-[#9391fa] to-[#4c1d95]">Projects</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Showcase of my recent work across different technologies and design disciplines
            </p>
          </div>

          {projectCategories.map((category, index) => (
            <div key={index} className="mb-12">
              <div className="mb-8 text-center">
                <p className="text-purple-400 text-sm font-semibold tracking-widest mb-2">
                  {category.title}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  {category.description}
                </h3>
              </div>

              {category.projects.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.projects.map((project, projectIndex) => (
                    <ProjectCard
                      key={`${category.title}-${projectIndex}`}
                      projectName={project.name}
                      projectDescription={project.description}
                      projectStackName={project.stack}
                      projectImage={project.image}
                      projectLink={project.projectLink}
                      codeLink={project.codeLink}
                      codelang1={project.languages[0]}
                      codelang2={project.languages[1]}
                      codelang3={project.languages[2]}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
                  <p className="text-gray-300 text-lg">
                    More projects in this category are coming soon.
                  </p>
                </div>
              )}
            </div>
          ))}

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 bg-gradient-to-br from-purple-900/50 to-cyan-900/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your vision to life with custom solutions tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              Get in Touch
            </button>
            <button
              onClick={() => window.open('https://wa.me/237673946230', '_blank')}
              className="px-8 py-4 border-2 border-green-500 text-green-400 rounded-lg font-semibold hover:bg-green-500/10 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Me
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home