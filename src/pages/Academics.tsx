import { BookOpen, Users, Award, Globe, GraduationCap, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const schools = [
  {
    name: "School of Engineering",
    programs: ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering"],
    students: "8,500+",
    faculty: "250+",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "School of Business",
    programs: ["MBA", "Finance", "Marketing", "Entrepreneurship"],
    students: "6,200+",
    faculty: "180+",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-emerald-500 to-teal-500"
  },
  {
    name: "School of Life Sciences",
    programs: ["Biology", "Chemistry", "Biochemistry", "Environmental Science"],
    students: "5,800+",
    faculty: "200+",
    image: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "School of Liberal Arts",
    programs: ["Psychology", "English", "History", "Philosophy"],
    students: "7,100+",
    faculty: "220+",
    image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    color: "from-orange-500 to-red-500"
  }
];

const Academics = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <GraduationCap className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Academic Excellence
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Discover world-class education across our diverse schools and programs, 
              designed to prepare you for success in an ever-evolving world.
            </p>
          </div>
        </div>
      </section>

      {/* Schools Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Schools & Colleges</h2>
            <p className="text-xl text-gray-600">Choose from our comprehensive range of academic programs</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {schools.map((school, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={school.image}
                    alt={school.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${school.color} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                </div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                  <div className="flex justify-end">
                    <div className="flex gap-2">
                      <Link 
                        to="/courses"
                        className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-30 transition-colors backdrop-blur-sm"
                      >
                        View Courses
                      </Link>
                      <Link 
                        to="/admission-form"
                        state={{ selectedProgram: `${school.name} Program` }}
                        className="bg-yellow-500 text-blue-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-400 transition-colors"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>
                  
                  <div>
                  <h3 className="text-2xl font-bold mb-4">{school.name}</h3>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                      <div className="text-2xl font-bold">{school.students}</div>
                      <div className="text-sm opacity-90">Students</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                      <div className="text-2xl font-bold">{school.faculty}</div>
                      <div className="text-sm opacity-90">Faculty</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {school.programs.slice(0, 3).map((program, idx) => (
                      <span key={idx} className="bg-white bg-opacity-30 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        {program}
                      </span>
                    ))}
                    {school.programs.length > 3 && (
                      <span className="bg-white bg-opacity-30 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        +{school.programs.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-yellow-300 mb-2">150+</div>
              <div className="text-blue-100">Degree Programs</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-yellow-300 mb-2">98%</div>
              <div className="text-blue-100">Employment Rate</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-yellow-300 mb-2">15:1</div>
              <div className="text-blue-100">Student-Faculty Ratio</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-yellow-300 mb-2">$75K</div>
              <div className="text-blue-100">Average Starting Salary</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;