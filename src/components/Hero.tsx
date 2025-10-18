import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import UCCentreLogo from './Logo';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div 
        className="relative min-h-[600px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      >
        <div className="absolute inset-0 bg-blue-900 bg-opacity-75"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="mb-8 animate-fade-in-up">
              <UCCentreLogo className="h-16 w-auto" textColor="text-white" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Leading Innovation in
              <span className="text-yellow-400 block">Higher Education</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              At University of California Centre, we're committed to academic excellence, 
              groundbreaking research, and preparing students to lead in an ever-changing world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/admission-form" className="bg-yellow-500 text-blue-900 px-8 py-4 rounded-lg font-semibold 
                               hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105
                               flex items-center justify-center group">
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold 
                               hover:bg-white hover:text-blue-900 transition-all duration-300">
                Visit Campus
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;