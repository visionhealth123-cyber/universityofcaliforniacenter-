import { GraduationCap, Calendar, DollarSign, FileText, Users, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const admissionSteps = [
  {
    step: "1",
    title: "Submit Application",
    description: "Complete your online application with personal information, academic history, and essays.",
    icon: FileText,
    color: "from-blue-500 to-cyan-500"
  },
  {
    step: "2", 
    title: "Submit Documents",
    description: "Provide transcripts, test scores, letters of recommendation, and other required materials.",
    icon: CheckCircle,
    color: "from-green-500 to-emerald-500"
  },
  {
    step: "3",
    title: "Review Process",
    description: "Our admissions committee carefully reviews your application and supporting materials.",
    icon: Users,
    color: "from-purple-500 to-pink-500"
  },
  {
    step: "4",
    title: "Decision & Enrollment",
    description: "Receive your admission decision and complete enrollment if accepted.",
    icon: Award,
    color: "from-orange-500 to-red-500"
  }
];

const deadlines = [
  { type: "Early Decision", date: "November 15", description: "Binding commitment for fall admission" },
  { type: "Regular Decision", date: "January 15", description: "Standard application deadline" },
  { type: "Transfer Students", date: "March 1", description: "For students transferring from other institutions" },
  { type: "Graduate Programs", date: "December 15", description: "Most graduate program applications" }
];

const requirements = [
  "High School Diploma or Equivalent",
  "Official Transcripts",
  "SAT or ACT Scores",
  "Letters of Recommendation (2-3)",
  "Personal Statement/Essays",
  "Application Fee ($75)"
];

const Admissions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <GraduationCap className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Join Our Community
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Begin your journey at UC Centre. We're looking for curious minds, 
              innovative thinkers, and passionate learners ready to make their mark.
            </p>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Process</h2>
            <p className="text-xl text-gray-600">Your path to UC Center in four simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                  <div className="relative p-8 text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white text-2xl font-bold mb-6`}>
                      {step.step}
                    </div>
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${step.color} text-white mb-4`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements & Deadlines */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Admission Requirements</h2>
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg hover:from-blue-100 hover:to-purple-100 transition-colors">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-4 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{requirement}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
                <p className="text-gray-700 mb-4">Our admissions counselors are here to guide you through the process. Email us at info@universityofcalifornia.center</p>
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors transform hover:scale-105">
                  <a href="mailto:info@universityofcalifornia.center">Contact Admissions</a>
                </button>
              </div>
            </div>

            {/* Deadlines */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Important Deadlines</h2>
              <div className="space-y-6">
                {deadlines.map((deadline, index) => (
                  <div key={index} className="bg-gradient-to-r from-white to-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{deadline.type}</h3>
                      <div className="flex items-center text-blue-600">
                        <Calendar className="h-5 w-5 mr-2" />
                        <span className="font-bold">{deadline.date}</span>
                      </div>
                    </div>
                    <p className="text-gray-600">{deadline.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Aid */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <DollarSign className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-4xl font-bold mb-4">Financial Aid & Scholarships</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We're committed to making education accessible. Over 85% of our students receive financial aid.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white bg-opacity-20 rounded-xl p-8 backdrop-blur-sm hover:bg-opacity-30 transition-colors">
              <div className="text-3xl font-bold text-yellow-300 mb-2">$45M</div>
              <div className="text-lg font-semibold mb-2">Annual Aid Awarded</div>
              <div className="text-blue-100">Supporting student success</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-8 backdrop-blur-sm hover:bg-opacity-30 transition-colors">
              <div className="text-3xl font-bold text-yellow-300 mb-2">85%</div>
              <div className="text-lg font-semibold mb-2">Students Receive Aid</div>
              <div className="text-blue-100">Making education affordable</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-8 backdrop-blur-sm hover:bg-opacity-30 transition-colors">
              <div className="text-3xl font-bold text-yellow-300 mb-2">$15K</div>
              <div className="text-lg font-semibold mb-2">Average Aid Package</div>
              <div className="text-blue-100">Reducing financial burden</div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 mr-4">
              Apply for Aid
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors transform hover:scale-105">
              Scholarship Opportunities
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Ready to Apply?</h3>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Take the first step toward your future. Start your application today and join 
              thousands of students pursuing their dreams at UC Centre.
            </p>
            <Link to="/admission-form" className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105 inline-flex items-center">
              Start Application
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;