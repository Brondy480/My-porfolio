import React from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  CodeBracketSquareIcon, 
  DevicePhoneMobileIcon, 
  PaintBrushIcon,
  GlobeAltIcon,
  ShoppingCartIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

function Services() {
  const navigate = useNavigate()

  const services = [
    {
      icon: CodeBracketSquareIcon,
      title: 'Full-Stack Development',
      description: 'End-to-end web application development using modern technologies like React, Node.js, and MongoDB. From database design to frontend implementation.',
      features: [
        'Custom web applications',
        'API development & integration',
        'Database design & optimization',
        'Authentication & security'
      ],
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android devices.',
      features: [
        'React Native development',
        'iOS & Android apps',
        'App store deployment',
        'Performance optimization'
      ],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: PaintBrushIcon,
      title: 'UI/UX Design',
      description: 'Creating intuitive and visually stunning interfaces that enhance user engagement and drive business results.',
      features: [
        'User research & analysis',
        'Wireframing & prototyping',
        'Visual design systems',
        'Usability testing'
      ],
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: GlobeAltIcon,
      title: 'WordPress Development',
      description: 'Custom WordPress solutions from simple blogs to complex e-commerce platforms with custom themes and plugins.',
      features: [
        'Custom theme development',
        'Plugin customization',
        'WooCommerce stores',
        'Performance optimization'
      ],
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: ShoppingCartIcon,
      title: 'E-Commerce Solutions',
      description: 'Complete online store setups with payment integration, inventory management, and customer experience optimization.',
      features: [
        'Online store setup',
        'Payment gateway integration',
        'Inventory management',
        'Order tracking systems'
      ],
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: RocketLaunchIcon,
      title: 'Digital Strategy',
      description: 'Comprehensive digital transformation consulting to help businesses leverage technology for growth and efficiency.',
      features: [
        'Technology consulting',
        'Digital transformation',
        'Performance analysis',
        'Growth strategy'
      ],
      color: 'from-violet-500 to-purple-600'
    }
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Discovery',
      description: 'Understanding your business needs, goals, and target audience through detailed consultation and research.'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Creating comprehensive project roadmap, wireframes, and technical specifications for your solution.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Building your solution using agile methodologies with regular updates and feedback incorporation.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'Deploying your project and providing ongoing maintenance, updates, and technical support.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#4c1d95] pt-24 pb-20">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-purple-400 text-lg mb-4 font-semibold">What I Offer</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Services</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Comprehensive digital solutions tailored to your business needs. 
            From concept to deployment, I provide end-to-end services that drive results.
          </p>
          <button 
            onClick={() => navigate('/contact')}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25 text-lg"
          >
            Start Your Project
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="container mx-auto px-6 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How I <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Work</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A proven process that ensures project success from start to finish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent -translate-y-1/2 z-0" />
              )}
              
              <div className="relative z-10 p-6 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                  {step.step}
                </span>
                <h3 className="text-xl font-bold text-white mt-4 mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6">
        <div className="relative p-12 rounded-3xl bg-gradient-to-br from-purple-900/50 to-cyan-900/50 border border-purple-500/20 overflow-hidden">
          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how I can help bring your vision to life with custom solutions tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25 text-lg"
              >
                Get in Touch
              </button>
              <button 
                onClick={() => window.open('https://wa.me/237673946230', '_blank')}
                className="px-8 py-4 border-2 border-green-500 text-green-400 rounded-lg font-semibold hover:bg-green-500/10 transition-colors duration-300 text-lg flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </button>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  )
}

export default Services