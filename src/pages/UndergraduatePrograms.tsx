import { useEffect, useState } from 'react';
import { BookOpen, Users, Award, Globe, Star, ChevronRight, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase, Program, Department } from '../lib/supabase';

interface ProgramWithDepartment extends Program {
  departments: Department;
}

const UndergraduatePrograms = () => {
  const [programs, setPrograms] = useState<ProgramWithDepartment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrograms = async () => {
      const { data, error } = await supabase
        .from('programs')
        .select(`
          *,
          departments (*)
        `)
        .eq('level', 'undergraduate')
        .eq('is_active', true)
        .order('name');

      if (!error && data) {
        setPrograms(data as ProgramWithDepartment[]);
      }
      setLoading(false);
    };

    fetchPrograms();
  }, []);

  const groupedPrograms = programs.reduce((acc, program) => {
    const deptType = program.departments.type;
    if (!acc[deptType]) {
      acc[deptType] = [];
    }
    acc[deptType].push(program);
    return acc;
  }, {} as Record<string, ProgramWithDepartment[]>);

  const typeLabels: Record<string, string> = {
    department: 'Academic Departments',
    research_center: 'Research Centers',
    program: 'Special Programs',
    initiative: 'Initiatives'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-cyan-50">
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-green-600 to-cyan-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <BookOpen className="h-16 w-16 mx-auto mb-6 text-cyan-200" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Undergraduate Programs
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Discover your passion and build the foundation for your future with our comprehensive
              undergraduate programs designed to prepare you for success in any field.
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="text-2xl text-gray-600">Loading programs...</div>
          </div>
        </section>
      ) : (
        <>
          {Object.entries(groupedPrograms).map(([type, typePrograms]) => (
            <section key={type} className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    {typeLabels[type] || type}
                  </h2>
                  <p className="text-xl text-gray-600">
                    {typePrograms.length} undergraduate program{typePrograms.length !== 1 ? 's' : ''} available
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {typePrograms.map((program) => (
                    <div
                      key={program.id}
                      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                    >
                      <div className="p-8">
                        <div className="flex items-start mb-4">
                          <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-lg mr-4">
                            <Building className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {program.name}
                            </h3>
                            <p className="text-sm text-gray-600">{program.departments.name}</p>
                          </div>
                        </div>

                        {program.degree_type && (
                          <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                            {program.degree_type}
                            {program.duration_years && ` • ${program.duration_years} years`}
                          </div>
                        )}

                        {program.description && (
                          <p className="text-gray-700 leading-relaxed mb-6 line-clamp-3">
                            {program.description}
                          </p>
                        )}

                        <div className="flex gap-3">
                          <Link
                            to="/courses"
                            className="flex-1 text-center bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                          >
                            View Courses
                          </Link>
                          <Link
                            to="/admission-form"
                            state={{ selectedProgram: program.name }}
                            className="flex-1 text-center bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all transform hover:scale-105 inline-flex items-center justify-center"
                          >
                            Apply Now
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </>
      )}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Undergraduate Experience</h2>
            <p className="text-xl text-gray-600">More than just academics - a complete college experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-6 w-24 h-24 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">500+ Clubs</h3>
              <p className="text-gray-600">Student organizations for every interest</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-6 w-24 h-24 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Award className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Research</h3>
              <p className="text-gray-600">Undergraduate research opportunities</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full p-6 w-24 h-24 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Globe className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Study Abroad</h3>
              <p className="text-gray-600">Programs in 50+ countries</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-6 w-24 h-24 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Star className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Career Services</h3>
              <p className="text-gray-600">98% job placement rate</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-cyan-200 mb-2 group-hover:scale-110 transition-transform">37,000+</div>
              <div className="text-blue-100">Undergraduate Students</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-cyan-200 mb-2 group-hover:scale-110 transition-transform">180+</div>
              <div className="text-blue-100">Undergraduate Majors</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-cyan-200 mb-2 group-hover:scale-110 transition-transform">15:1</div>
              <div className="text-blue-100">Student-Faculty Ratio</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-cyan-200 mb-2 group-hover:scale-110 transition-transform">98%</div>
              <div className="text-blue-100">Graduation Rate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Start Your Journey</h3>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join thousands of undergraduate students pursuing their dreams at UC Centre.
              Discover your passion and build the foundation for your future success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 inline-block text-center">
                Browse All Courses
              </Link>
              <Link to="/admission-form" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors transform hover:scale-105 inline-block text-center">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UndergraduatePrograms;
