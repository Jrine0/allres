import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
          Jitin Raju
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-6">
          Full Stack Developer
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm md:text-base text-gray-600 mb-8">
          <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
            <MapPin className="w-4 h-4" />
            Bangalore, India
          </a>
          <a href="tel:+919380892511" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
            <Phone className="w-4 h-4" />
            +91 9380892511
          </a>
          <a href="mailto:jitin4530@gmail.com" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
            <Mail className="w-4 h-4" />
            jitin4530@gmail.com
          </a>
        </div>
        <div className="flex items-center justify-center gap-4">
          <a 
            href="https://linkedin.com/in/jitin-raju-3a751527a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
          <a 
            href="https://github.com/Jrine0" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
 
