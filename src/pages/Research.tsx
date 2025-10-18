import { Microscope, Lightbulb, TrendingUp, Users, Award, Globe, Zap, Atom } from 'lucide-react';

const researchCenters = [
  {
    name: "Center for AI & Machine Learning",
    description: "Advancing artificial intelligence through cutting-edge research in deep learning, neural networks, and computational intelligence.",
    funding: "$45M",
    projects: "120+",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    icon: TrendingUp,
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "Biomedical Research Institute",
    description: "Pioneering medical breakthroughs in genetics, neuroscience, and personalized medicine for better human health.",
    funding: "$62M",
    projects: "85+",
    image: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    icon: Microscope,
    color: "from-green-500 to-emerald-500"
  },
  {
    name: "Sustainable Energy Lab",
    description: "Developing renewable energy solutions and clean technologies for a sustainable future.",
    funding: "$38M",
    projects: "95+",
    image: "https://images.pexels.com/photos/9799731/pexels-photo-9799731.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    icon: Zap,
    color: "from-yellow-500 to-orange-500"
  },
  {
    name: "Quantum Computing Center",
    description: "Exploring quantum mechanics applications in computing, cryptography, and complex problem solving.",
    funding: "$52M",
    projects: "65+",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    icon: Atom,
    color: "from-purple-500 to-pink-500"
  }
];

const achievements = [
  { icon: Award, number: "15", label: "Nobel Laureates", color: "text-yellow-500" },
  { icon: Globe, number: "200+", label: "Research Centers", color: "text-blue-500" },
  { icon: Users, number: "2,500", label: "Research Faculty", color: "text-green-500" },
  { icon: Lightbulb, number: "500+", label: "Patents Filed", color: "text-purple-500" }
];

const ResearchPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <Microscope className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Research & Innovation
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Pushing the boundaries of human knowledge through groundbreaking research 
              that addresses the world's most pressing challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Research Centers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leading Research Centers</h2>
            <p className="text-xl text-gray-600">World-class facilities driving innovation across disciplines</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {researchCenters.map((center, index) => {
              const IconComponent = center.icon;
              return (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={center.image}
                      alt={center.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${center.color} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                  </div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                    <div className="flex items-center mb-4">
                      <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4 backdrop-blur-sm">
                        <IconComponent className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-bold">{center.name}</h3>
                    </div>
                    
                    <div className="flex-1 mb-6">
                      <p className="text-lg leading-relaxed opacity-95">{center.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm text-center">
                        <div className="text-2xl font-bold">{center.funding}</div>
                        <div className="text-sm opacity-90">Annual Funding</div>
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm text-center">
                        <div className="text-2xl font-bold">{center.projects}</div>
                        <div className="text-sm opacity-90">Active Projects</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Research Excellence</h2>
            <p className="text-xl text-indigo-100">Recognized globally for our contributions to science and innovation</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-white bg-opacity-20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                    <IconComponent className="h-10 w-10 text-yellow-300" />
                  </div>
                  <div className="text-3xl font-bold text-yellow-300 mb-2">{achievement.number}</div>
                  <div className="text-indigo-100">{achievement.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Join Our Research Community</h3>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Be part of groundbreaking research that shapes the future. Explore opportunities 
              for collaboration, funding, and innovation. Contact us at info@universityofcalifornia.center
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
                Research Opportunities
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors transform hover:scale-105">
                Funding Programs
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResearchPage;