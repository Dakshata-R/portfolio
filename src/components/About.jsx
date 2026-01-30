function About() {
  const tools = [
    { name: 'vscode', icon: '/assets/vscode.png' },
    { name: 'postman', icon: '/assets/postmanlogo.jpg' },
    { name: 'mongodb', icon: '/assets/mongodb.png' },
    { name: 'figma', icon: '/assets/figma.png' },
    { name: 'git', icon: '/assets/git.png' },
  ];

  const data = [
    {
      name: 'Languages',
      icon1: '/assets/code-icon.png',
      icon2: '/assets/code-icon-dark.png',
      description: 'HTML, CSS, JavaScript React Js, Java, Python',
    },
    {
      name: 'Education',
      icon1: '/assets/edu-icon.png',
      icon2: '/assets/edu-icon-dark.png',
      description: 'B.E in Computer Science',
    },
    {
      name: 'Projects',
      icon1: '/assets/project-icon.png',
      icon2: '/assets/project-icon-dark.png',
      description: 'Built 2+ projects',
    },
  ];

  return (
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">Introduction</h4>
      <h2 className="text-center text-5xl font-Ovo">About me</h2>

      <div className="w-full my-20">
        <div className="max-w-4xl mx-auto">
          <p className="mb-12 text-lg font-Ovo text-center max-w-3xl mx-auto">
            Enthusiastic pre-final year engineering student eager to join exciting projects, explore and grow in a collaborative, learning-focused environment. Passionate about problem solving, web development and gaining deeper insights into the field of Computer Science and Engineering.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {data.map((item) => (
              <div key={item.name} className="border border-gray-300 dark:border-white/30 rounded-xl p-8 cursor-pointer hover:bg-lightHover hover:-translate-y-2 duration-500 hover:shadow-black dark:hover:shadow-white/80 dark:hover:bg-darkHover/50 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative">
                    <img src={item.icon1} alt="" className="w-8 dark:hidden" />
                    <img src={item.icon2} alt="" className="w-8 hidden dark:block" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 dark:text-white">{item.name}</h3>
                </div>
                <p className="text-gray-600 text-base dark:text-white/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 dark:bg-darkHover/30 rounded-2xl p-8 border border-gray-200 dark:border-white/20">
            <h4 className="text-2xl font-Ovo text-gray-700 dark:text-white/80 mb-8 text-center">Tools I Use</h4>
            
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {tools.map((tool) => (
                <div key={tool.name} className="flex flex-col items-center group cursor-pointer">
                  <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 border border-gray-300 dark:border-white/30 rounded-xl bg-white dark:bg-darkHover/50 group-hover:-translate-y-2 duration-500 group-hover:shadow-lg transition-all">
                    <img 
                      src={tool.icon} 
                      alt={tool.name} 
                      className="w-8 h-8 md:w-10 md:h-10 object-contain" 
                    />
                  </div>
                  <span className="mt-3 text-sm font-medium text-gray-600 dark:text-white/70 capitalize">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;