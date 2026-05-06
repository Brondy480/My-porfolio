import React from 'react'

function ProjectCard(props) {
  return (
    <div className='m-6'>
      <div className='w-full max-w-lg relative border border-purple-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 bg-violet-900/30'>
        {/* Image Section */}
        <div className='relative overflow-hidden h-48'>
          <div 
            className='w-full h-full bg-cover bg-center'
            style={{ backgroundImage: `url(${props.projectImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-violet-900/80 to-transparent" />
          <span className='absolute top-3 right-3 px-3 py-1 rounded-full bg-violet-800/80 text-purple-200 text-sm'>
            {props.projectStackName}
          </span>
        </div>

        {/* Content Section */}
        <div className='p-6'>
          <h2 className='text-2xl font-bold text-white mb-3'>
            {props.projectName}
          </h2>
          <p className='text-gray-300 mb-4 leading-relaxed'>
            {props.projectDescription}
          </p>

          {/* Tech Tags */}
          <div className='flex flex-wrap gap-2 mb-6'>
            {[props.codelang1, props.codelang2, props.codelang3].map((lang, index) => (
              lang && (
                <span 
                  key={index}
                  className='px-3 py-1 bg-violet-800/50 text-purple-200 rounded-full text-sm border border-purple-700/50'
                >
                  {lang}
                </span>
              )
            ))}
          </div>

          {/* Action Buttons */}
          <div className='flex gap-4'>
            {props.projectLink && (
              <a
                href={props.projectLink}
                target='_blank'
                rel='noreferrer'
                className='flex-1 px-4 py-2 border border-purple-500 text-purple-300 rounded-lg hover:bg-purple-500/20 transition-colors duration-300 text-center'
              >
                Live Demo
              </a>
            )}
            {props.codeLink ? (
              <a
                href={props.codeLink}
                target='_blank'
                rel='noreferrer'
                className='flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-opacity duration-300 text-center'
              >
                View Code
              </a>
            ) : (
              <div className='flex-1 px-4 py-2 border border-purple-500 text-purple-300 rounded-lg bg-white/5 text-center'>
                Code available soon
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard