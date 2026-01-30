function Work() {
  const work = [
    {
      name: 'Drone Analytics Dashboard',
      icon: '/assets/drone-img.png',
      description: 'Frontend project',
      tech: 'React, Chart.js, Tailwind',
      link: 'https://github.com/Dakshata-R/AeroSwift_DroneDeliverySoftware',
    },
    {
      name: 'Brain Tumor Detection',
      icon: '/assets/brain-img.png',
      description: 'ML Integrated',
      tech: 'Python, TensorFlow, Flask',
      link: 'https://github.com/Dakshata-R/Brain-Tumor-Detection-and-Classification',
    },
    {
      name: 'User Registration',
      icon: '/assets/crud-img.png',
      description: 'MERN Stack',
      tech: 'MongoDB, Express, React, Node',
      link: 'https://github.com/Dakshata-R/mern-user-registration-system',
    },
    {
      name: 'UI/UX designing',
      icon: '/assets/ui-img.png',
      description: 'UI/UX Design',
      tech: 'Figma, Adobe XD',
      link: 'https://www.figma.com/design/LejTq87axKc7VxLApoScW3/Untitled?node-id=0-1&t=SBPFQ8h0oQ3R78Gv-1',
    }
  ];

  return (
    <div id="work" className="w-full px-[12%] py-16 scroll-mt-20">
      <div className="text-center mb-16">
        <h4 className="mb-4 text-xl font-Ovo text-gray-600 dark:text-white/70">My Portfolio</h4>
        <h2 className="text-5xl md:text-6xl font-Ovo mb-8">My Latest Work</h2>
        <p className="text-lg font-Ovo text-gray-700 dark:text-white/80 max-w-3xl mx-auto leading-relaxed">
          A showcase of my recent projects in web development, machine learning, and UI/UX design.
        </p>
      </div>

      {/* Option 1: Card Layout with Clear Separation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-10">
        {work.map((item) => (
          <div 
            key={item.name} 
            className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-darkHover/30 border border-gray-200 dark:border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            {/* Image Container with Overlay */}
            <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-darkHover">
              <div 
                className="absolute inset-0 bg-no-repeat bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url(${item.icon})` }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Tech Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 dark:bg-darkHover/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 dark:text-white">
                  {item.description}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{item.name}</h3>
              </div>
              
              <p className="text-gray-600 dark:text-white/70 text-sm mb-4">
                {item.tech}
              </p>
              
               
              <a href={item.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 group-hover:gap-3 transition-all"
              >
                View Project Details
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Work;