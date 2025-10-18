import { Award, Users, Globe, BookOpen, Target, Eye, Heart, Star } from 'lucide-react';

const milestones = [
  { year: "1868", event: "University Founded", description: "Established as a premier public research university" },
  { year: "1920", event: "First Nobel Prize", description: "Faculty member wins Nobel Prize in Physics" },
  { year: "1960", event: "Major Expansion", description: "Campus doubles in size with new research facilities" },
  { year: "1995", event: "Digital Innovation", description: "Launches first online degree programs" },
  { year: "2010", event: "Global Partnerships", description: "Establishes international research collaborations" },
  { year: "2024", event: "Sustainability Leader", description: "Achieves carbon neutrality campus-wide" }
];

const leadership = [
  {
    name: "Dr. Sarah Chen",
    title: "Chancellor",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    bio: "Leading UC Center with 20+ years in higher education administration and research excellence."
  },
  {
    name: "Dr. Michael Rodriguez",
    title: "Provost & Vice Chancellor",
    image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    bio: "Overseeing academic affairs with expertise in curriculum development and faculty excellence."
  },
  {
    name: "Dr. Jennifer Park",
    title: "Vice Chancellor of Research",
    image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    bio: "Driving innovation and research initiatives across all disciplines and departments."
  },
  {
    name: "Dr. Robert Johnson",
    title: "Vice Chancellor of Student Affairs",
    image: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    bio: "Enhancing student experience and campus life through comprehensive support services."
  }
];

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "Pursuing the highest standards in education, research, and service to society.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Eye,
    title: "Innovation",
    description: "Fostering creativity and breakthrough thinking that advances human knowledge.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Heart,
    title: "Inclusion",
    description: "Creating a welcoming environment where all perspectives are valued and heard.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Star,
    title: "Impact",
    description: "Making a meaningful difference in our communities and the world at large.",
    color: "from-orange-500 to-red-500"
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <Award className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              About UC Centre
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              For over 150 years, we've been at the forefront of education, research, and innovation, 
              shaping minds and transforming communities worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-blue-600 p-3 rounded-lg mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To advance knowledge through world-class education and groundbreaking research, 
                while fostering innovation and preparing students to become leaders who will 
                address the challenges of tomorrow and create a better world for all.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-purple-600 p-3 rounded-lg mr-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be the world's premier public research university, recognized for academic 
                excellence, innovative research, and positive global impact, while remaining 
                accessible and committed to serving the public good.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={index}
                  className="group text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${value.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our History</h2>
            <p className="text-xl text-gray-600">Key milestones in our journey of excellence</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.event}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">Visionary leaders guiding our institution forward</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="group text-center">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={leader.image}
                    alt={leader.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{leader.title}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">156</div>
              <div className="text-blue-100">Years of Excellence</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">45,000+</div>
              <div className="text-blue-100">Students</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">3,500+</div>
              <div className="text-blue-100">Faculty & Staff</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">500K+</div>
              <div className="text-blue-100">Alumni Worldwide</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;