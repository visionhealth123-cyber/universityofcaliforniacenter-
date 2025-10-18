import { Microscope, Lightbulb, TrendingUp, Users as Users2 } from 'lucide-react';

const researchAreas = [
  {
    icon: Microscope,
    title: "Biomedical Innovation",
    description: "Advancing healthcare through cutting-edge research in genetics, neuroscience, and drug development.",
    image: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    icon: Lightbulb,
    title: "Sustainable Technology",
    description: "Developing clean energy solutions and environmental technologies for a sustainable future.",
    image: "https://images.pexels.com/photos/9799731/pexels-photo-9799731.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    icon: TrendingUp,
    title: "Artificial Intelligence",
    description: "Pioneering AI research in machine learning, robotics, and computational intelligence.",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  }
];

const stats = [
  { number: "$850M", label: "Research Funding" },
  { number: "200+", label: "Research Centers" }, 
  { number: "15,000", label: "Research Publications" },
  { number: "500+", label: "Faculty Researchers" }
];

const Research = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Leading Research & Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our world-class researchers are pushing the boundaries of knowledge and creating solutions 
            for tomorrow's challenges
          </p>
        </div>

        {/* Research Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {researchAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{area.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{area.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;