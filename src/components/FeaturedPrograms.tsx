import { BookOpen, Users, Award, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    icon: BookOpen,
    title: "Engineering & Technology",
    description: "Cutting-edge programs in computer science, electrical engineering, and emerging technologies.",
    link: "#"
  },
  {
    icon: Users,
    title: "Business & Management", 
    description: "Comprehensive business education with focus on innovation and entrepreneurship.",
    link: "#"
  },
  {
    icon: Award,
    title: "Life Sciences",
    description: "Research-driven programs in biology, chemistry, and biomedical sciences.",
    link: "#"
  },
  {
    icon: Globe,
    title: "Global Studies",
    description: "Interdisciplinary approach to understanding global challenges and opportunities.",
    link: "#"
  }
];

const FeaturedPrograms = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            World-Class Academic Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover innovative programs designed to prepare you for success in your chosen field
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 
                          border border-gray-100 group hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-6 group-hover:text-blue-700 transition-colors">
                  <IconComponent className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {program.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {program.description}
                </p>
                
                <Link 
                  to="/admission-form"
                  state={{ selectedProgram: program.title }}
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 
                            transition-colors group-hover:translate-x-1 transform duration-200"
                >
                  Apply Now
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrograms;