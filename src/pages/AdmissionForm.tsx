import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { User, GraduationCap, FileText, Users, MapPin, Phone, Mail, Calendar, Upload, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  
  // Academic Information
  appliedProgram: string;
  studyMode: string;
  startTerm: string;
  previousEducation: string;
  institutionName: string;
  graduationYear: string;
  gpa: string;
  testScores: string;
  
  // References
  reference1Name: string;
  reference1Email: string;
  reference1Phone: string;
  reference1Relationship: string;
  reference2Name: string;
  reference2Email: string;
  reference2Phone: string;
  reference2Relationship: string;
  
  // Additional Information
  personalStatement: string;
  workExperience: string;
  extracurriculars: string;
  financialAid: string;
}

const programs = [
  // Undergraduate Programs
  { category: "Undergraduate", name: "Bachelor of Science in Computer Science", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Business Administration", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Science in Data Science", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Engineering - Electrical", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Engineering - Mechanical", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Science in Biology", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Arts in Psychology", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Science in Nursing", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Arts in Economics", level: "UG" },
  { category: "Undergraduate", name: "Bachelor of Science in Mathematics", level: "UG" },
  
  // Master's Programs
  { category: "Master's", name: "Master of Business Administration (MBA)", level: "PG" },
  { category: "Master's", name: "Master of Science in Computer Science", level: "PG" },
  { category: "Master's", name: "Master of Science in Data Analytics", level: "PG" },
  { category: "Master's", name: "Master of Engineering - Software Engineering", level: "PG" },
  { category: "Master's", name: "Master of Science in Artificial Intelligence", level: "PG" },
  { category: "Master's", name: "Master of Public Health", level: "PG" },
  { category: "Master's", name: "Master of Education", level: "PG" },
  { category: "Master's", name: "Master of Science in Finance", level: "PG" },
  { category: "Master's", name: "Master of Science in Cybersecurity", level: "PG" },
  { category: "Master's", name: "Master of Science in Biomedical Engineering", level: "PG" },
  
  // Doctoral Programs
  { category: "Doctoral", name: "PhD in Computer Science", level: "PhD" },
  { category: "Doctoral", name: "PhD in Business Administration", level: "PhD" },
  { category: "Doctoral", name: "PhD in Data Science", level: "PhD" },
  { category: "Doctoral", name: "PhD in Engineering", level: "PhD" },
  { category: "Doctoral", name: "PhD in Psychology", level: "PhD" },
  { category: "Doctoral", name: "PhD in Biology", level: "PhD" },
  { category: "Doctoral", name: "Doctor of Medicine (MD)", level: "PhD" },
  { category: "Doctoral", name: "Doctor of Education (Ed.D.)", level: "PhD" },
  { category: "Doctoral", name: "Doctor of Nursing Practice (DNP)", level: "PhD" },
  { category: "Doctoral", name: "Juris Doctor (JD)", level: "PhD" }
  


  // Oxford University Online Programs - Undergraduate
  ,
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in English Literature - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Computer Science - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in History - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Mathematics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Philosophy - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Physics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Economics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Chemistry - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Modern Languages - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Biology - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Classics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Linguistics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Geography - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Music - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Theology - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Astrophysics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Archaeology - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Financial Mathematics - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Science in Software Engineering - Oxford", level: "UG" },
  { category: "Oxford Undergraduate", name: "Bachelor of Arts in Philosophy, Politics and Economics - Oxford", level: "UG" },
  
  // Harvard University Online Programs - Undergraduate
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Psychology - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Data Science - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Political Science - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Engineering - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Sociology - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Environmental Science - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Art History - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Neuroscience - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Anthropology - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Statistics - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Business Administration - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Biochemistry - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Applied Mathematics - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Molecular Biology - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Bioengineering - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Science in Astronomy - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Arts in Comparative Literature - Harvard", level: "UG" },
  { category: "Harvard Undergraduate", name: "Bachelor of Fine Arts in Digital Media - Harvard", level: "UG" },
  
  // Oxford University Graduate Programs
  { category: "Oxford Graduate", name: "Master of Business Administration (MBA) - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Computer Science - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Arts in English Literature - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Data Science - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Arts in History - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Mathematics - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Arts in Philosophy - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Physics - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Public Policy - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Engineering - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Artificial Intelligence - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Cybersecurity - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Finance - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of International Relations - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Economics - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Machine Learning - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Biotechnology - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Digital Marketing - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Renewable Energy - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Financial Technology - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Robotics - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Nanotechnology - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Science in Project Management - Oxford", level: "PG" },
  { category: "Oxford Graduate", name: "Master of Fine Arts in Creative Writing - Oxford", level: "PG" },
  
  // Harvard University Graduate Programs
  { category: "Harvard Graduate", name: "Master of Business Administration (MBA) - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Public Administration - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Education - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Data Science - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Public Health - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Computer Science - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Arts in Psychology - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Statistics - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Divinity - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Biostatistics - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Laws (LLM) - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Environmental Science - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Fine Arts - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Neuroscience - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Bioengineering - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Quantum Computing - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Climate Change - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Health Informatics - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Global Health - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Social Innovation - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Bioinformatics - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Urban Planning - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Computational Biology - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Healthcare Management - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Blockchain Technology - Harvard", level: "PG" },
  { category: "Harvard Graduate", name: "Master of Science in Investment Management - Harvard", level: "PG" },
  
  // Oxford University Doctoral Programs
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Computer Science - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Mathematics - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Physics - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in English Literature - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in History - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Philosophy - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Economics - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Chemistry - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Biology - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Engineering - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Business Administration (DBA) - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Artificial Intelligence - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Climate Science - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Biotechnology - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Cybersecurity - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in International Relations - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Renewable Energy - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Financial Economics - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Digital Humanities - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Linguistics - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Information Systems - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in Management - Oxford", level: "PhD" },
  { category: "Oxford Doctoral", name: "Doctor of Philosophy (PhD) in History and Philosophy of Science - Oxford", level: "PhD" },
  
  // Harvard University Doctoral Programs
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Psychology - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Neuroscience - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Political Science - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Sociology - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Anthropology - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Statistics - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Computer Science - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Economics - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Environmental Science - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Bioengineering - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Medicine (MD) - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Education (EdD) - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Juris Doctor (JD) - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Public Health (DrPH) - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Data Science - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Quantum Physics - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Machine Learning - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Genomics - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Cognitive Science - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Global Health - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Social Policy - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Archaeology - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Philosophy (PhD) in Art History - Harvard", level: "PhD" },
  { category: "Harvard Doctoral", name: "Doctor of Nursing Practice (DNP) - Harvard", level: "PhD" }
];

const AdmissionForm = () => {
  const location = useLocation();
  const selectedProgramFromState = location.state?.selectedProgram || '';
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', gender: '',
    nationality: '', address: '', city: '', state: '', zipCode: '', country: '',
    appliedProgram: selectedProgramFromState, studyMode: '', startTerm: '', previousEducation: '',
    institutionName: '', graduationYear: '', gpa: '', testScores: '',
    reference1Name: '', reference1Email: '', reference1Phone: '', reference1Relationship: '',
    reference2Name: '', reference2Email: '', reference2Phone: '', reference2Relationship: '',
    personalStatement: '', workExperience: '', extracurriculars: '', financialAid: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Here you would typically send the data to your backend
    console.log('Application submitted:', formData);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted Successfully!</h1>
            <p className="text-lg text-gray-600 mb-6">
              Thank you for applying to UC Centre. Your application has been received and is being reviewed by our admissions committee.
            </p>
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
              <ul className="text-left text-blue-800 space-y-2">
                <li>• You'll receive a confirmation email within 24 hours</li>
                <li>• Our admissions team will review your application</li>
                <li>• You'll be contacted for any additional requirements</li>
                <li>• Decision notification within 2-4 weeks</li>
                <li>• Questions? Contact us at info@universityofcalifornia.center</li>
              </ul>
            </div>
            <div className="text-sm text-gray-500">
              Application ID: UC-{Date.now()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <GraduationCap className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
          <h1 className="text-4xl font-bold mb-4">Apply to UC Centre</h1>
          <p className="text-xl text-blue-100">Start your journey with us today</p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <div className={`ml-3 text-sm font-medium ${
                  currentStep >= step ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step === 1 && 'Personal Info'}
                  {step === 2 && 'Academic Info'}
                  {step === 3 && 'References'}
                  {step === 4 && 'Review & Submit'}
                </div>
                {step < 4 && <div className={`flex-1 h-1 mx-4 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                }`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
          
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center mb-6">
                <User className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nationality *</label>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                    <option value="CN">China</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State/Province</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ZIP/Postal Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Academic Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center mb-6">
                <GraduationCap className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Academic Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Program Applied For *</label>
                  <select
                    name="appliedProgram"
                    value={formData.appliedProgram}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a Program</option>
                    {programs.map((program, index) => (
                      <option key={index} value={program.name}>
                        {program.name} ({program.level})
                      </option>
                    ))}
                    {/* Add individual courses as options */}
                    <optgroup label="Individual Courses">
                      <option value="Accounting">Accounting</option>
                      <option value="Aerospace Engineering">Aerospace Engineering</option>
                      <option value="Agricultural Sciences">Agricultural Sciences</option>
                      <option value="American Studies">American Studies</option>
                      <option value="Anthropology">Anthropology</option>
                      <option value="Applied Mathematics">Applied Mathematics</option>
                      <option value="Archaeology and Anthropology">Archaeology and Anthropology</option>
                      <option value="Architecture">Architecture</option>
                      <option value="Art History">Art History</option>
                      <option value="Artificial Intelligence">Artificial Intelligence</option>
                      <option value="Asian and Middle Eastern Studies">Asian and Middle Eastern Studies</option>
                      <option value="Astronomy">Astronomy</option>
                      <option value="Athletic Training">Athletic Training</option>
                      <option value="Biochemistry">Biochemistry</option>
                      <option value="Bioengineering">Bioengineering</option>
                      <option value="Biology">Biology</option>
                      <option value="Biomedical Sciences">Biomedical Sciences</option>
                      <option value="Biotechnology">Biotechnology</option>
                      <option value="Broadcasting">Broadcasting</option>
                      <option value="Building Construction">Building Construction</option>
                      <option value="Business Administration">Business Administration</option>
                      <option value="Business Analytics">Business Analytics</option>
                      <option value="Chemical Engineering">Chemical Engineering</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Civil Engineering">Civil Engineering</option>
                      <option value="Classical Archaeology and Ancient History">Classical Archaeology and Ancient History</option>
                      <option value="Classics">Classics</option>
                      <option value="Communications">Communications</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Creative Writing">Creative Writing</option>
                      <option value="Criminal Justice">Criminal Justice</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Dance">Dance</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Dentistry">Dentistry</option>
                      <option value="Dietetics">Dietetics</option>
                      <option value="Digital Media">Digital Media</option>
                      <option value="Drama and Theater">Drama and Theater</option>
                      <option value="Earth Sciences">Earth Sciences</option>
                      <option value="Economics">Economics</option>
                      <option value="Education">Education</option>
                      <option value="Electrical Engineering">Electrical Engineering</option>
                      <option value="Engineering Science">Engineering Science</option>
                      <option value="English Language and Literature">English Language and Literature</option>
                      <option value="Entrepreneurship">Entrepreneurship</option>
                      <option value="Environmental Science">Environmental Science</option>
                      <option value="Exercise Science">Exercise Science</option>
                      <option value="Fashion Design">Fashion Design</option>
                      <option value="Film Studies">Film Studies</option>
                      <option value="Finance">Finance</option>
                      <option value="Fine Art">Fine Art</option>
                      <option value="Forensic Science">Forensic Science</option>
                      <option value="French">French</option>
                      <option value="Game Design">Game Design</option>
                      <option value="Genetics">Genetics</option>
                      <option value="Geography">Geography</option>
                      <option value="German">German</option>
                      <option value="Global Studies">Global Studies</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Health Sciences">Health Sciences</option>
                      <option value="History">History</option>
                      <option value="Hospitality Management">Hospitality Management</option>
                      <option value="Human Resources">Human Resources</option>
                      <option value="Human Sciences">Human Sciences</option>
                      <option value="Industrial Engineering">Industrial Engineering</option>
                      <option value="Information Systems">Information Systems</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="International Relations">International Relations</option>
                      <option value="Italian">Italian</option>
                      <option value="Japanese">Japanese</option>
                      <option value="Jewish Studies">Jewish Studies</option>
                      <option value="Journalism">Journalism</option>
                      <option value="Kinesiology">Kinesiology</option>
                      <option value="Korean">Korean</option>
                      <option value="Latin American Studies">Latin American Studies</option>
                      <option value="Law">Law</option>
                      <option value="Library Science">Library Science</option>
                      <option value="Linguistics">Linguistics</option>
                      <option value="Marine Biology">Marine Biology</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Materials Science">Materials Science</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                      <option value="Media Studies">Media Studies</option>
                      <option value="Medicine">Medicine</option>
                      <option value="Microbiology">Microbiology</option>
                      <option value="Modern Languages">Modern Languages</option>
                      <option value="Music">Music</option>
                      <option value="Neuroscience">Neuroscience</option>
                      <option value="Nuclear Engineering">Nuclear Engineering</option>
                      <option value="Nursing">Nursing</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Occupational Therapy">Occupational Therapy</option>
                      <option value="Oceanography">Oceanography</option>
                      <option value="Operations Management">Operations Management</option>
                      <option value="Oriental Studies">Oriental Studies</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Philosophy">Philosophy</option>
                      <option value="Photography">Photography</option>
                      <option value="Physical Therapy">Physical Therapy</option>
                      <option value="Physics">Physics</option>
                      <option value="Political Science">Political Science</option>
                      <option value="Psychology">Psychology</option>
                      <option value="Public Health">Public Health</option>
                      <option value="Quantitative Finance">Quantitative Finance</option>
                      <option value="Recreation Management">Recreation Management</option>
                      <option value="Religion">Religion</option>
                      <option value="Robotics Engineering">Robotics Engineering</option>
                      <option value="Russian">Russian</option>
                      <option value="Social Work">Social Work</option>
                      <option value="Sociology">Sociology</option>
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="Spanish">Spanish</option>
                      <option value="Sports Management">Sports Management</option>
                      <option value="Statistics">Statistics</option>
                      <option value="Supply Chain Management">Supply Chain Management</option>
                      <option value="Theater Arts">Theater Arts</option>
                      <option value="Theology and Religion">Theology and Religion</option>
                      <option value="Tourism Management">Tourism Management</option>
                      <option value="Translation Studies">Translation Studies</option>
                      <option value="Urban Planning">Urban Planning</option>
                      <option value="Veterinary Medicine">Veterinary Medicine</option>
                      <option value="Visual Arts">Visual Arts</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Women's Studies">Women's Studies</option>
                      <option value="X-ray Technology">X-ray Technology</option>
                      <option value="Yoga Therapy">Yoga Therapy</option>
                      <option value="Zoology">Zoology</option>
                    </optgroup>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Study Mode *</label>
                  <select
                    name="studyMode"
                    value={formData.studyMode}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Study Mode</option>
                    <option value="online">Online Learning</option>
                    <option value="on-campus">On-Campus Learning</option>
                    <option value="hybrid">Hybrid Learning</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Start Term *</label>
                  <select
                    name="startTerm"
                    value={formData.startTerm}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Term</option>
                    <option value="fall-2024">Fall 2024</option>
                    <option value="spring-2025">Spring 2025</option>
                    <option value="summer-2025">Summer 2025</option>
                    <option value="fall-2025">Fall 2025</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Highest Education Level *</label>
                  <select
                    name="previousEducation"
                    value={formData.previousEducation}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Education Level</option>
                    <option value="high-school">High School Diploma</option>
                    <option value="associate">Associate Degree</option>
                    <option value="bachelor">Bachelor's Degree</option>
                    <option value="master">Master's Degree</option>
                    <option value="doctorate">Doctorate Degree</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name *</label>
                  <input
                    type="text"
                    name="institutionName"
                    value={formData.institutionName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Graduation Year *</label>
                  <input
                    type="number"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    required
                    min="1950"
                    max="2030"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">GPA/Grade *</label>
                  <input
                    type="text"
                    name="gpa"
                    value={formData.gpa}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., 3.8/4.0 or A-"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Test Scores</label>
                  <input
                    type="text"
                    name="testScores"
                    value={formData.testScores}
                    onChange={handleInputChange}
                    placeholder="SAT, ACT, GRE, GMAT, etc."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Work Experience</label>
                <textarea
                  name="workExperience"
                  value={formData.workExperience}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe your relevant work experience..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Step 3: References */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center mb-6">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">References</h2>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-blue-800">Please provide two references who can speak to your academic or professional qualifications.</p>
              </div>
              
              {/* Reference 1 */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Reference 1 *</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="reference1Name"
                      value={formData.reference1Name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="reference1Email"
                      value={formData.reference1Email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="reference1Phone"
                      value={formData.reference1Phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Relationship *</label>
                    <select
                      name="reference1Relationship"
                      value={formData.reference1Relationship}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Relationship</option>
                      <option value="professor">Professor/Teacher</option>
                      <option value="supervisor">Supervisor/Manager</option>
                      <option value="colleague">Colleague</option>
                      <option value="mentor">Mentor</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Reference 2 */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Reference 2 *</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="reference2Name"
                      value={formData.reference2Name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="reference2Email"
                      value={formData.reference2Email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="reference2Phone"
                      value={formData.reference2Phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Relationship *</label>
                    <select
                      name="reference2Relationship"
                      value={formData.reference2Relationship}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Relationship</option>
                      <option value="professor">Professor/Teacher</option>
                      <option value="supervisor">Supervisor/Manager</option>
                      <option value="colleague">Colleague</option>
                      <option value="mentor">Mentor</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Personal Statement *</label>
                <textarea
                  name="personalStatement"
                  value={formData.personalStatement}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  placeholder="Tell us about yourself, your goals, and why you want to join UC Centre..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Extracurricular Activities</label>
                <textarea
                  name="extracurriculars"
                  value={formData.extracurriculars}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe your extracurricular activities, volunteer work, achievements..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Financial Aid Interest</label>
                <select
                  name="financialAid"
                  value={formData.financialAid}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Option</option>
                  <option value="yes">Yes, I'm interested in financial aid</option>
                  <option value="no">No, I don't need financial aid</option>
                  <option value="maybe">I might need financial aid</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center mb-6">
                <FileText className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                  <p className="text-yellow-800">Please review all information carefully before submitting your application.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}</p>
                    <p><span className="font-medium">Email:</span> {formData.email}</p>
                    <p><span className="font-medium">Phone:</span> {formData.phone}</p>
                    <p><span className="font-medium">Country:</span> {formData.country}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Academic Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Program:</span> {formData.appliedProgram}</p>
                    <p><span className="font-medium">Study Mode:</span> {formData.studyMode}</p>
                    <p><span className="font-medium">Start Term:</span> {formData.startTerm}</p>
                    <p><span className="font-medium">Previous Education:</span> {formData.previousEducation}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">References</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Reference 1:</span> {formData.reference1Name}</p>
                    <p><span className="font-medium">Reference 2:</span> {formData.reference2Name}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Application Fee</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Application Fee:</span> $75 USD</p>
                    <p className="text-gray-600">Payment will be processed after submission</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-2">Terms and Conditions</h3>
                <div className="space-y-2 text-sm text-blue-800">
                  <label className="flex items-start">
                    <input type="checkbox" required className="mt-1 mr-2" />
                    <span>I certify that all information provided in this application is true and complete to the best of my knowledge.</span>
                  </label>
                  <label className="flex items-start">
                    <input type="checkbox" required className="mt-1 mr-2" />
                    <span>I understand that providing false information may result in rejection of my application or dismissal from the university.</span>
                  </label>
                  <label className="flex items-start">
                    <input type="checkbox" required className="mt-1 mr-2" />
                    <span>I agree to the university's terms and conditions and privacy policy.</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-semibold ${
                currentStep === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              Previous
            </button>
            
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Submit Application
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdmissionForm;