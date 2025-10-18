import { MapPin, Users, Calendar, Coffee } from 'lucide-react';

const highlights = [
  {
    icon: Users,
    title: "Diverse Community",
    description: "Join a vibrant community of 45,000+ students from all 50 states and 100+ countries.",
    image: "https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    icon: Calendar,
    title: "500+ Student Organizations",
    description: "From academic clubs to cultural groups, find your passion and connect with like-minded peers.",
    image: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    icon: MapPin,
    title: "Beautiful Campus",
    description: "Study and live on one of America's most beautiful campuses with modern facilities and historic charm.",
    image: "https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    icon: Coffee,
    title: "Dining & Recreation",
    description: "Enjoy diverse dining options, state-of-the-art fitness centers, and endless recreational activities.",
    image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  }
];

const CampusLife = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Vibrant Campus Life
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience college life beyond the classroom with endless opportunities for growth, 
            connection, and discovery
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon;
            return (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-white 
                          border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-1/2 aspect-square sm:aspect-auto">
                    <img 
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="sm:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center mb-4">
                      <div className="bg-yellow-100 text-yellow-600 p-3 rounded-lg mr-4">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{highlight.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-blue-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Be Part of Our Community?</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Schedule a campus visit and see firsthand what makes UC Centre special. Contact us at info@universityofcalifornia.center
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold 
                               hover:bg-gray-100 transition-colors">
                Schedule Visit
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold 
                               hover:bg-white hover:text-blue-600 transition-colors">
                Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusLife;