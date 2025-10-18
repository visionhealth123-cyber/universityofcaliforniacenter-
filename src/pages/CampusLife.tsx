import { Users, Calendar, Coffee, MapPin, Heart, Music, Dumbbell, Book } from 'lucide-react';

const lifeAspects = [
  {
    icon: Users,
    title: "Student Organizations",
    description: "Join over 500 clubs and organizations covering every interest imaginable.",
    image: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-blue-500 to-cyan-500",
    stats: "500+ Clubs"
  },
  {
    icon: Dumbbell,
    title: "Recreation & Fitness",
    description: "State-of-the-art fitness centers, intramural sports, and outdoor adventures.",
    image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-green-500 to-emerald-500",
    stats: "50+ Sports"
  },
  {
    icon: Coffee,
    title: "Dining & Social Spaces",
    description: "Diverse dining options and vibrant social spaces for connection and relaxation.",
    image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-orange-500 to-red-500",
    stats: "25+ Venues"
  },
  {
    icon: Music,
    title: "Arts & Culture",
    description: "Rich cultural programming including concerts, theater, and art exhibitions.",
    image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-purple-500 to-pink-500",
    stats: "200+ Events"
  }
];

const housingOptions = [
  {
    name: "Freshman Residence Halls",
    description: "Traditional residence halls designed for first-year students with built-in community programming.",
    features: ["Shared rooms", "Dining plans included", "24/7 support", "Study lounges"],
    image: "https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    name: "Upperclass Apartments",
    description: "Modern apartment-style living for upperclass students with more independence.",
    features: ["Private bedrooms", "Full kitchens", "Living areas", "Parking available"],
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    name: "Graduate Housing",
    description: "Quiet, professional environment designed specifically for graduate students and families.",
    features: ["Studio & 1-2BR", "Family-friendly", "Quiet study areas", "Professional community"],
    image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  }
];

const CampusLifePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <Heart className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Vibrant Campus Life
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto leading-relaxed">
              Experience college life beyond the classroom with endless opportunities for growth, 
              connection, and unforgettable memories.
            </p>
          </div>
        </div>
      </section>

      {/* Life Aspects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Life at UC Center</h2>
            <p className="text-xl text-gray-600">Discover what makes our campus community special</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {lifeAspects.map((aspect, index) => {
              const IconComponent = aspect.icon;
              return (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={aspect.image}
                      alt={aspect.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${aspect.color} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                  </div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                    <div className="flex items-center mb-4">
                      <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4 backdrop-blur-sm">
                        <IconComponent className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{aspect.title}</h3>
                        <div className="text-sm opacity-90">{aspect.stats}</div>
                      </div>
                    </div>
                    
                    <div className="flex-1 mb-6">
                      <p className="text-lg leading-relaxed opacity-95">{aspect.description}</p>
                    </div>
                    
                    <button className="bg-white bg-opacity-20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-30 transition-colors backdrop-blur-sm self-start">
                      Learn More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Housing Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Housing & Dining</h2>
            <p className="text-xl text-gray-600">Comfortable living spaces that feel like home</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {housingOptions.map((option, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={option.image}
                    alt={option.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{option.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>
                  <div className="space-y-2">
                    {option.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Stats */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">By the Numbers</h2>
            <p className="text-xl text-indigo-100">Our vibrant community in numbers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="bg-white bg-opacity-20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                <Users className="h-10 w-10 text-yellow-300" />
              </div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">45,000+</div>
              <div className="text-indigo-100">Students</div>
            </div>
            <div className="group">
              <div className="bg-white bg-opacity-20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                <Calendar className="h-10 w-10 text-yellow-300" />
              </div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">1,200+</div>
              <div className="text-indigo-100">Annual Events</div>
            </div>
            <div className="group">
              <div className="bg-white bg-opacity-20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                <MapPin className="h-10 w-10 text-yellow-300" />
              </div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">1,200</div>
              <div className="text-indigo-100">Acre Campus</div>
            </div>
            <div className="group">
              <div className="bg-white bg-opacity-20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                <Book className="h-10 w-10 text-yellow-300" />
              </div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">95%</div>
              <div className="text-indigo-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Experience Campus Life</h3>
            <p className="text-xl text-pink-100 mb-8 leading-relaxed">
              See what makes UC Centre special. Schedule a campus visit and experience 
              our vibrant community firsthand. Email us at info@universityofcalifornia.center
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
                Schedule Visit
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors transform hover:scale-105">
                Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CampusLifePage;