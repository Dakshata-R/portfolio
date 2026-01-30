import { useState } from 'react';

function Services() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const services = [
    {
      name: 'React JS Free Course',
      icon: '/assets/web-icon.png',
      description: 'React fundamentals and component-based UI development by Scaler Topics',
      pdf: '/assets/reactjs-free-course.pdf',
    },
    {
      name: 'Crash course on Python',
      icon: '/assets/mobile-icon.png',
      description: 'Python basics for scripting and problem-solving by Google',
      pdf: '/assets/crash-course-on-python.pdf',
    },
    {
      name: 'Fundamentals of Digital Marketing',
      icon: '/assets/ui-icon.png',
      description: 'Core digital marketing concepts and analytics by Google',
      pdf: '/assets/fundamentals-of-digital-marketing.pdf',
    },
    {
      name: 'Climate data analysis with Python',
      icon: '/assets/graphics-icon.png',
      description: 'Python-based analysis of real-world climate data by UK Centre for Ecology & Hydrology',
      pdf: '/assets/climate-data-analysis-with-python.pdf',
    }
  ];

  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target.id === 'certificate-modal') {
      closeCertificate();
    }
  };

  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h2 className="text-center text-5xl font-Ovo mb-12">My Certifications</h2>

      <div className="grid grid-cols-auto gap-8 my-10">
        {services.map((service) => (
          <div 
            key={service.name} 
            className="border border-gray-300 dark:border-white/30 rounded-xl px-8 py-12 hover:shadow-2xl cursor-pointer hover:bg-lightHover hover:-translate-y-2 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white/20 transition-all group"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src={service.icon} alt="" className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{service.name}</h3>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed dark:text-white/80 mb-8">{service.description}</p>
            
            <button
              onClick={() => openCertificate(service)}
              className="group flex items-center gap-3 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
            >
              <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                View Certificate
              </span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div 
          id="certificate-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <div className="relative bg-white dark:bg-darkTheme rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-white/20">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                  {selectedCertificate.name}
                </h3>
                <p className="text-gray-600 dark:text-white/70 mt-1">
                  {selectedCertificate.description}
                </p>
              </div>
              
              {/* Close Button (Cross Mark) */}
              <button
                onClick={closeCertificate}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-darkHover hover:bg-gray-200 dark:hover:bg-darkHover/80 transition-colors group"
                aria-label="Close modal"
              >
                <svg 
                  className="w-5 h-5 text-gray-600 dark:text-white/70 group-hover:text-gray-800 dark:group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body - PDF Viewer */}
            <div className="p-6 h-[calc(90vh-120px)]">
              <div className="w-full h-full border border-gray-300 dark:border-white/20 rounded-lg overflow-hidden bg-gray-50 dark:bg-darkHover/30">
                {selectedCertificate.pdf ? (
                  <iframe
                    src={`${selectedCertificate.pdf}#view=fitH`}
                    title={selectedCertificate.name}
                    className="w-full h-full"
                    frameBorder="0"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500 dark:text-white/50">Certificate preview not available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-darkHover/30">
              <p className="text-sm text-gray-600 dark:text-white/70">
                PDF Document • {selectedCertificate.pdf.split('/').pop()}
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={selectedCertificate.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Download PDF
                </a>
                <button
                  onClick={closeCertificate}
                  className="px-4 py-2 border border-gray-300 dark:border-white/30 rounded-lg hover:bg-gray-100 dark:hover:bg-darkHover transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;