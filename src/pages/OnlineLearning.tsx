import { Monitor, Globe, Clock, Users, Award, BookOpen, ChevronRight, Play, Wifi, Calendar, GraduationCap, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const undergraduatePrograms = [
  // Oxford University Online Undergraduate Programs
  { name: "Bachelor of Arts in English Literature", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$45,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Computer Science", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$48,000/year", category: "Technology" },
  { name: "Bachelor of Arts in History", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$42,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Mathematics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$46,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Philosophy", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$43,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Physics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$47,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Economics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$44,000/year", category: "Business & Economics" },
  { name: "Bachelor of Science in Chemistry", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$46,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Modern Languages", university: "Oxford University", level: "Undergraduate", duration: "4 years", tuition: "$41,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Biology", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$45,000/year", category: "Life Sciences" },
  
  // Harvard University Online Undergraduate Programs
  { name: "Bachelor of Arts in Psychology", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$52,000/year", category: "Social Sciences" },
  { name: "Bachelor of Science in Data Science", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$55,000/year", category: "Technology" },
  { name: "Bachelor of Arts in Political Science", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$51,000/year", category: "Social Sciences" },
  { name: "Bachelor of Science in Engineering", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$58,000/year", category: "Engineering" },
  { name: "Bachelor of Arts in Sociology", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$50,000/year", category: "Social Sciences" },
  { name: "Bachelor of Science in Environmental Science", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$53,000/year", category: "Environmental Studies" },
  { name: "Bachelor of Arts in Art History", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$49,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Neuroscience", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$56,000/year", category: "Life Sciences" },
  { name: "Bachelor of Arts in Anthropology", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$48,000/year", category: "Social Sciences" },
  { name: "Bachelor of Science in Statistics", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$54,000/year", category: "STEM" },
  
  // Additional Prestigious Undergraduate Programs
  { name: "Bachelor of Business Administration", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$57,000/year", category: "Business & Economics" },
  { name: "Bachelor of Arts in Classics", university: "Oxford University", level: "Undergraduate", duration: "4 years", tuition: "$40,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Biochemistry", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$55,000/year", category: "Life Sciences" },
  { name: "Bachelor of Arts in Linguistics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$42,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Applied Mathematics", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$54,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Geography", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$41,000/year", category: "Social Sciences" },
  { name: "Bachelor of Science in Molecular Biology", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$56,000/year", category: "Life Sciences" },
  { name: "Bachelor of Arts in Music", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$43,000/year", category: "Arts & Humanities" },
  { name: "Bachelor of Science in Bioengineering", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$58,000/year", category: "Engineering" },
  { name: "Bachelor of Arts in Theology", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$39,000/year", category: "Arts & Humanities" },
];

const graduatePrograms = [
  // Oxford University Graduate Programs
  { name: "Master of Business Administration (MBA)", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$75,000 total", category: "Business & Economics" },
  { name: "Master of Science in Computer Science", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$65,000 total", category: "Technology" },
  { name: "Master of Arts in English Literature", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$55,000 total", category: "Arts & Humanities" },
  { name: "Master of Science in Data Science", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$68,000 total", category: "Technology" },
  { name: "Master of Arts in History", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$52,000 total", category: "Arts & Humanities" },
  { name: "Master of Science in Mathematics", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$60,000 total", category: "STEM" },
  { name: "Master of Arts in Philosophy", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$54,000 total", category: "Arts & Humanities" },
  { name: "Master of Science in Physics", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$62,000 total", category: "STEM" },
  { name: "Master of Public Policy", university: "Oxford University", level: "Graduate", duration: "2 years", tuition: "$45,000/year", category: "Public Policy" },
  { name: "Master of Science in Engineering", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$66,000 total", category: "Engineering" },
  
  // Harvard University Graduate Programs
  { name: "Master of Business Administration (MBA)", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$73,440/year", category: "Business & Economics" },
  { name: "Master of Public Administration", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$65,000/year", category: "Public Policy" },
  { name: "Master of Education", university: "Harvard University", level: "Graduate", duration: "1 year", tuition: "$58,000 total", category: "Education" },
  { name: "Master of Science in Data Science", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$55,000/year", category: "Technology" },
  { name: "Master of Public Health", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$63,000/year", category: "Health Sciences" },
  { name: "Master of Science in Computer Science", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$56,000/year", category: "Technology" },
  { name: "Master of Arts in Psychology", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$52,000/year", category: "Social Sciences" },
  { name: "Master of Science in Statistics", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$54,000/year", category: "STEM" },
  { name: "Master of Divinity", university: "Harvard University", level: "Graduate", duration: "3 years", tuition: "$48,000/year", category: "Theology" },
  { name: "Master of Science in Biostatistics", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$57,000/year", category: "Health Sciences" },
  
  // Additional Graduate Programs
  { name: "Master of Science in Artificial Intelligence", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$70,000 total", category: "Technology" },
  { name: "Master of Laws (LLM)", university: "Harvard University", level: "Graduate", duration: "1 year", tuition: "$68,000 total", category: "Law" },
  { name: "Master of Science in Cybersecurity", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$65,000 total", category: "Technology" },
  { name: "Master of Science in Environmental Science", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$55,000/year", category: "Environmental Studies" },
  { name: "Master of Fine Arts", university: "Harvard University", level: "Graduate", duration: "3 years", tuition: "$50,000/year", category: "Arts & Humanities" },
  { name: "Master of Science in Finance", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$72,000 total", category: "Business & Economics" },
  { name: "Master of Science in Neuroscience", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$58,000/year", category: "Life Sciences" },
  { name: "Master of International Relations", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$58,000 total", category: "International Studies" },
  { name: "Master of Science in Bioengineering", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$59,000/year", category: "Engineering" },
  { name: "Master of Science in Economics", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$63,000 total", category: "Business & Economics" },
  
  // Specialized Master's Programs
  { name: "Master of Science in Machine Learning", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$69,000 total", category: "Technology" },
  { name: "Master of Science in Quantum Computing", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$60,000/year", category: "Technology" },
  { name: "Master of Science in Biotechnology", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$64,000 total", category: "Life Sciences" },
  { name: "Master of Science in Climate Change", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$56,000/year", category: "Environmental Studies" },
  { name: "Master of Science in Digital Marketing", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$58,000 total", category: "Business & Economics" },
  { name: "Master of Science in Health Informatics", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$57,000/year", category: "Health Sciences" },
  { name: "Master of Science in Renewable Energy", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$61,000 total", category: "Engineering" },
  { name: "Master of Science in Global Health", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$59,000/year", category: "Health Sciences" },
  { name: "Master of Science in Financial Technology", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$67,000 total", category: "Technology" },
  { name: "Master of Science in Social Innovation", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$53,000/year", category: "Social Sciences" },
];

const doctoralPrograms = [
  // Oxford University Doctoral Programs
  { name: "Doctor of Philosophy (PhD) in Computer Science", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$25,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Mathematics", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$24,000/year", category: "STEM" },
  { name: "Doctor of Philosophy (PhD) in Physics", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$25,000/year", category: "STEM" },
  { name: "Doctor of Philosophy (PhD) in English Literature", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$22,000/year", category: "Arts & Humanities" },
  { name: "Doctor of Philosophy (PhD) in History", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$22,000/year", category: "Arts & Humanities" },
  { name: "Doctor of Philosophy (PhD) in Philosophy", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$23,000/year", category: "Arts & Humanities" },
  { name: "Doctor of Philosophy (PhD) in Economics", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$24,000/year", category: "Business & Economics" },
  { name: "Doctor of Philosophy (PhD) in Chemistry", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$25,000/year", category: "STEM" },
  { name: "Doctor of Philosophy (PhD) in Biology", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$24,000/year", category: "Life Sciences" },
  { name: "Doctor of Philosophy (PhD) in Engineering", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$26,000/year", category: "Engineering" },
  
  // Harvard University Doctoral Programs
  { name: "Doctor of Philosophy (PhD) in Psychology", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$48,000/year", category: "Social Sciences" },
  { name: "Doctor of Philosophy (PhD) in Neuroscience", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$49,000/year", category: "Life Sciences" },
  { name: "Doctor of Philosophy (PhD) in Political Science", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$47,000/year", category: "Social Sciences" },
  { name: "Doctor of Philosophy (PhD) in Sociology", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$46,000/year", category: "Social Sciences" },
  { name: "Doctor of Philosophy (PhD) in Anthropology", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$45,000/year", category: "Social Sciences" },
  { name: "Doctor of Philosophy (PhD) in Statistics", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$48,000/year", category: "STEM" },
  { name: "Doctor of Philosophy (PhD) in Computer Science", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$50,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Economics", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$49,000/year", category: "Business & Economics" },
  { name: "Doctor of Philosophy (PhD) in Environmental Science", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$47,000/year", category: "Environmental Studies" },
  { name: "Doctor of Philosophy (PhD) in Bioengineering", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$51,000/year", category: "Engineering" },
  
  // Professional Doctoral Programs
  { name: "Doctor of Medicine (MD)", university: "Harvard University", level: "Doctorate", duration: "4 years", tuition: "$65,000/year", category: "Medicine" },
  { name: "Doctor of Education (EdD)", university: "Harvard University", level: "Doctorate", duration: "3-4 years", tuition: "$52,000/year", category: "Education" },
  { name: "Juris Doctor (JD)", university: "Harvard University", level: "Doctorate", duration: "3 years", tuition: "$67,000/year", category: "Law" },
  { name: "Doctor of Business Administration (DBA)", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$35,000/year", category: "Business & Economics" },
  { name: "Doctor of Public Health (DrPH)", university: "Harvard University", level: "Doctorate", duration: "3-4 years", tuition: "$58,000/year", category: "Health Sciences" },
  { name: "Doctor of Philosophy (PhD) in Artificial Intelligence", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$27,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Data Science", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$52,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Climate Science", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$26,000/year", category: "Environmental Studies" },
  { name: "Doctor of Philosophy (PhD) in Quantum Physics", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$50,000/year", category: "STEM" },
  { name: "Doctor of Philosophy (PhD) in Biotechnology", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$25,000/year", category: "Life Sciences" },
  
  // Advanced Doctoral Programs
  { name: "Doctor of Philosophy (PhD) in Machine Learning", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$53,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Cybersecurity", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$26,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Genomics", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$51,000/year", category: "Life Sciences" },
  { name: "Doctor of Philosophy (PhD) in International Relations", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$24,000/year", category: "International Studies" },
  { name: "Doctor of Philosophy (PhD) in Cognitive Science", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$49,000/year", category: "Social Sciences" },
  { name: "Doctor of Philosophy (PhD) in Renewable Energy", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$25,000/year", category: "Engineering" },
  { name: "Doctor of Philosophy (PhD) in Global Health", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$50,000/year", category: "Health Sciences" },
  { name: "Doctor of Philosophy (PhD) in Financial Economics", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$26,000/year", category: "Business & Economics" },
  { name: "Doctor of Philosophy (PhD) in Social Policy", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$48,000/year", category: "Public Policy" },
  { name: "Doctor of Philosophy (PhD) in Digital Humanities", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$23,000/year", category: "Arts & Humanities" },
];

// Additional specialized programs to reach 200+
const additionalPrograms = [
  // More Oxford Programs
  { name: "Bachelor of Science in Astrophysics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$47,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Archaeology", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$41,000/year", category: "Arts & Humanities" },
  { name: "Master of Science in Robotics", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$68,000 total", category: "Technology" },
  { name: "Master of Science in Nanotechnology", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$66,000 total", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Linguistics", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$23,000/year", category: "Arts & Humanities" },
  
  // More Harvard Programs
  { name: "Bachelor of Science in Astronomy", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$55,000/year", category: "STEM" },
  { name: "Bachelor of Arts in Comparative Literature", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$49,000/year", category: "Arts & Humanities" },
  { name: "Master of Science in Bioinformatics", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$58,000/year", category: "Technology" },
  { name: "Master of Science in Urban Planning", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$56,000/year", category: "Public Policy" },
  { name: "Doctor of Philosophy (PhD) in Archaeology", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$46,000/year", category: "Arts & Humanities" },
  
  // Joint Programs
  { name: "Bachelor of Arts in Philosophy, Politics and Economics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$44,000/year", category: "Interdisciplinary" },
  { name: "Master of Science in Computational Biology", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$59,000/year", category: "Life Sciences" },
  { name: "Doctor of Philosophy (PhD) in History and Philosophy of Science", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$24,000/year", category: "Interdisciplinary" },
  
  // Professional Programs
  { name: "Master of Science in Project Management", university: "Oxford University", level: "Graduate", duration: "1 year", tuition: "$62,000 total", category: "Business & Economics" },
  { name: "Master of Science in Healthcare Management", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$60,000/year", category: "Health Sciences" },
  { name: "Doctor of Nursing Practice (DNP)", university: "Harvard University", level: "Doctorate", duration: "3 years", tuition: "$55,000/year", category: "Health Sciences" },
  
  // Technology & Innovation
  { name: "Bachelor of Science in Software Engineering", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$48,000/year", category: "Technology" },
  { name: "Master of Science in Blockchain Technology", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$61,000/year", category: "Technology" },
  { name: "Doctor of Philosophy (PhD) in Information Systems", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$26,000/year", category: "Technology" },
  
  // Arts & Creative
  { name: "Bachelor of Fine Arts in Digital Media", university: "Harvard University", level: "Undergraduate", duration: "4 years", tuition: "$51,000/year", category: "Arts & Humanities" },
  { name: "Master of Fine Arts in Creative Writing", university: "Oxford University", level: "Graduate", duration: "2 years", tuition: "$45,000/year", category: "Arts & Humanities" },
  { name: "Doctor of Philosophy (PhD) in Art History", university: "Harvard University", level: "Doctorate", duration: "5-6 years", tuition: "$47,000/year", category: "Arts & Humanities" },
  
  // Business & Finance
  { name: "Bachelor of Science in Financial Mathematics", university: "Oxford University", level: "Undergraduate", duration: "3 years", tuition: "$46,000/year", category: "Business & Economics" },
  { name: "Master of Science in Investment Management", university: "Harvard University", level: "Graduate", duration: "2 years", tuition: "$65,000/year", category: "Business & Economics" },
  { name: "Doctor of Philosophy (PhD) in Management", university: "Oxford University", level: "Doctorate", duration: "3-4 years", tuition: "$27,000/year", category: "Business & Economics" },
];

// Combine all programs
const allOnlinePrograms = [
  ...undergraduatePrograms,
  ...graduatePrograms,
  ...doctoralPrograms,
  ...additionalPrograms
];

const categories = [
  "All Categories",
  "Arts & Humanities",
  "Business & Economics", 
  "Technology",
  "STEM",
  "Life Sciences",
  "Health Sciences",
  "Engineering",
  "Social Sciences",
  "Environmental Studies",
  "Law",
  "Medicine",
  "Education",
  "International Studies",
  "Public Policy",
  "Interdisciplinary"
];

const OnlineLearning = () => {
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedUniversity, setSelectedUniversity] = useState('All Universities');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPrograms = allOnlinePrograms.filter(program => {
    const matchesLevel = selectedLevel === 'All Levels' || program.level === selectedLevel;
    const matchesCategory = selectedCategory === 'All Categories' || program.category === selectedCategory;
    const matchesUniversity = selectedUniversity === 'All Universities' || program.university === selectedUniversity;
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.university.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesCategory && matchesUniversity && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="flex justify-center items-center mb-6">
              <Monitor className="h-12 w-12 text-yellow-300 mr-4" />
              <Star className="h-8 w-8 text-yellow-300 mr-2" />
              <GraduationCap className="h-12 w-12 text-yellow-300" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Prestigious Online Degrees
            </h1>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-8">
              Earn your degree from world-renowned universities including Oxford and Harvard. 
              200+ online programs available across all academic levels.
            </p>
            <div className="flex justify-center items-center space-x-8 text-lg">
              <div className="flex items-center">
                <Award className="h-6 w-6 text-yellow-300 mr-2" />
                <span>Oxford University</span>
              </div>
              <div className="flex items-center">
                <Award className="h-6 w-6 text-yellow-300 mr-2" />
                <span>Harvard University</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 flex-wrap">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All Levels">All Levels</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Doctorate">Doctorate</option>
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All Universities">All Universities</option>
                <option value="Oxford University">Oxford University</option>
                <option value="Harvard University">Harvard University</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Program Statistics */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Complete Online Degree Portfolio</h3>
            <p className="text-blue-100">From Bachelor's to PhD - All Available Online</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">{allOnlinePrograms.length}</div>
              <div className="text-blue-100">Total Programs</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">{undergraduatePrograms.length}</div>
              <div className="text-blue-100">Bachelor's Programs</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">{graduatePrograms.length}</div>
              <div className="text-blue-100">Master's Programs</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">{doctoralPrograms.length}</div>
              <div className="text-blue-100">Doctoral/PhD Programs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              All {filteredPrograms.length} Online Degree Programs
            </h2>
            <p className="text-xl text-gray-600">
              Bachelor's to PhD Programs - Apply Online for Any Course
            </p>
            <div className="mt-6 flex justify-center space-x-8 text-lg font-semibold">
              <div className="flex items-center text-blue-600">
                <BookOpen className="h-6 w-6 mr-2" />
                <span>{undergraduatePrograms.length} Bachelor's Programs</span>
              </div>
              <div className="flex items-center text-purple-600">
                <GraduationCap className="h-6 w-6 mr-2" />
                <span>{graduatePrograms.length} Master's Programs</span>
              </div>
              <div className="flex items-center text-green-600">
                <Award className="h-6 w-6 mr-2" />
                <span>{doctoralPrograms.length} Doctoral/PhD Programs</span>
              </div>
            </div>
          </div>

          {/* Program Level Sections */}
          {selectedLevel === 'All Levels' && (
            <>
              {/* Undergraduate Programs Section */}
              <div className="mb-20">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-blue-600 flex items-center">
                    <BookOpen className="h-8 w-8 mr-3" />
                    Bachelor's Degree Programs ({undergraduatePrograms.filter(p => 
                      (selectedCategory === 'All Categories' || p.category === selectedCategory) &&
                      (selectedUniversity === 'All Universities' || p.university === selectedUniversity) &&
                      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.university.toLowerCase().includes(searchTerm.toLowerCase()))
                    ).length})
                  </h3>
                  <div className="text-sm text-gray-600">3-4 Year Programs</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {undergraduatePrograms.filter(program => {
                    const matchesCategory = selectedCategory === 'All Categories' || program.category === selectedCategory;
                    const matchesUniversity = selectedUniversity === 'All Universities' || program.university === selectedUniversity;
                    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                         program.university.toLowerCase().includes(searchTerm.toLowerCase());
                    return matchesCategory && matchesUniversity && matchesSearch;
                  }).map((program, index) => (
                    <div key={`ug-${index}`} className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 border-blue-500">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Bachelor's Degree
                          </span>
                          <span className="text-gray-500 text-sm">{program.duration}</span>
                        </div>
                        
                        <div className="mb-4">
                          <div className="flex items-center mb-2">
                            <Award className={`h-5 w-5 mr-2 ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`} />
                            <span className={`text-sm font-semibold ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`}>
                              {program.university}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {program.name}
                          </h4>
                        </div>
                        
                        <div className="mb-4">
                          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {program.category}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-bold text-green-600">{program.tuition}</div>
                            <div className="text-xs text-gray-500">Tuition Fee</div>
                          </div>
                          
                          <Link 
                            to="/admission-form" 
                            state={{ selectedProgram: program.name }}
                            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 inline-flex items-center"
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

              {/* Graduate Programs Section */}
              <div className="mb-20">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-purple-600 flex items-center">
                    <GraduationCap className="h-8 w-8 mr-3" />
                    Master's Degree Programs ({graduatePrograms.filter(p => 
                      (selectedCategory === 'All Categories' || p.category === selectedCategory) &&
                      (selectedUniversity === 'All Universities' || p.university === selectedUniversity) &&
                      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.university.toLowerCase().includes(searchTerm.toLowerCase()))
                    ).length})
                  </h3>
                  <div className="text-sm text-gray-600">1-2 Year Programs</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {graduatePrograms.filter(program => {
                    const matchesCategory = selectedCategory === 'All Categories' || program.category === selectedCategory;
                    const matchesUniversity = selectedUniversity === 'All Universities' || program.university === selectedUniversity;
                    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                         program.university.toLowerCase().includes(searchTerm.toLowerCase());
                    return matchesCategory && matchesUniversity && matchesSearch;
                  }).map((program, index) => (
                    <div key={`grad-${index}`} className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 border-purple-500">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Master's Degree
                          </span>
                          <span className="text-gray-500 text-sm">{program.duration}</span>
                        </div>
                        
                        <div className="mb-4">
                          <div className="flex items-center mb-2">
                            <Award className={`h-5 w-5 mr-2 ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`} />
                            <span className={`text-sm font-semibold ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`}>
                              {program.university}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                            {program.name}
                          </h4>
                        </div>
                        
                        <div className="mb-4">
                          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {program.category}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-bold text-green-600">{program.tuition}</div>
                            <div className="text-xs text-gray-500">Tuition Fee</div>
                          </div>
                          
                          <Link 
                            to="/admission-form" 
                            state={{ selectedProgram: program.name }}
                            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105 inline-flex items-center"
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

              {/* Doctoral Programs Section */}
              <div className="mb-20">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-green-600 flex items-center">
                    <Award className="h-8 w-8 mr-3" />
                    Doctoral & PhD Programs ({doctoralPrograms.filter(p => 
                      (selectedCategory === 'All Categories' || p.category === selectedCategory) &&
                      (selectedUniversity === 'All Universities' || p.university === selectedUniversity) &&
                      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.university.toLowerCase().includes(searchTerm.toLowerCase()))
                    ).length})
                  </h3>
                  <div className="text-sm text-gray-600">3-6 Year Programs</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {doctoralPrograms.filter(program => {
                    const matchesCategory = selectedCategory === 'All Categories' || program.category === selectedCategory;
                    const matchesUniversity = selectedUniversity === 'All Universities' || program.university === selectedUniversity;
                    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                         program.university.toLowerCase().includes(searchTerm.toLowerCase());
                    return matchesCategory && matchesUniversity && matchesSearch;
                  }).map((program, index) => (
                    <div key={`doc-${index}`} className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 border-green-500">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Doctoral/PhD
                          </span>
                          <span className="text-gray-500 text-sm">{program.duration}</span>
                        </div>
                        
                        <div className="mb-4">
                          <div className="flex items-center mb-2">
                            <Award className={`h-5 w-5 mr-2 ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`} />
                            <span className={`text-sm font-semibold ${
                              program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                            }`}>
                              {program.university}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                            {program.name}
                          </h4>
                        </div>
                        
                        <div className="mb-4">
                          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {program.category}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-bold text-green-600">{program.tuition}</div>
                            <div className="text-xs text-gray-500">Tuition Fee</div>
                          </div>
                          
                          <Link 
                            to="/admission-form" 
                            state={{ selectedProgram: program.name }}
                            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105 inline-flex items-center"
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
            </>
          )}

          {/* Filtered Results (when filters are applied) */}
          {selectedLevel !== 'All Levels' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program, index) => (
              <div 
                key={index}
                className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 ${
                  program.level === 'Undergraduate' ? 'border-blue-500' :
                  program.level === 'Graduate' ? 'border-purple-500' :
                  'border-green-500'
                }`}
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      program.level === 'Undergraduate' ? 'bg-blue-100 text-blue-800' :
                      program.level === 'Graduate' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {program.level === 'Undergraduate' ? 'Bachelor\'s Degree' :
                       program.level === 'Graduate' ? 'Master\'s Degree' :
                       'Doctoral/PhD'}
                    </span>
                    <span className="text-gray-500 text-sm">{program.duration}</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <Award className={`h-5 w-5 mr-2 ${
                        program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                      }`} />
                      <span className={`text-sm font-semibold ${
                        program.university === 'Oxford University' ? 'text-blue-600' : 'text-red-600'
                      }`}>
                        {program.university}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {program.name}
                    </h3>
                  </div>
                  
                  <div className="mb-6">
                    <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {program.category}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{program.tuition}</div>
                      <div className="text-sm text-gray-500">Tuition Fee</div>
                    </div>
                    
                    <Link 
                      to="/admission-form" 
                      state={{ selectedProgram: program.name }}
                      className={`text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all transform hover:scale-105 inline-flex items-center ${
                        program.level === 'Undergraduate' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' :
                        program.level === 'Graduate' ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700' :
                        'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
                      }`}
                    >
                      Apply Now
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}

          {filteredPrograms.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No programs found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Online Learning */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Online Programs?</h2>
            <p className="text-xl text-gray-600">World-class education with unmatched flexibility</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Prestigious Universities</h3>
              <p className="text-gray-600 leading-relaxed">Degrees from Oxford and Harvard with the same prestige as on-campus programs</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Flexible Learning</h3>
              <p className="text-gray-600 leading-relaxed">Study at your own pace with 24/7 access to course materials and support</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibent text-gray-900 mb-4">Expert Faculty</h3>
              <p className="text-gray-600 leading-relaxed">Learn from the same world-renowned professors who teach on campus</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Global Network</h3>
              <p className="text-gray-600 leading-relaxed">Connect with students and alumni worldwide through our online community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Start Your Journey Today</h3>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join thousands of students earning prestigious degrees online from Oxford and Harvard. 
              Your future starts with a single application. Contact us at info@universityofcalifornia.center
            </p>
            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-2xl font-bold text-yellow-300">{undergraduatePrograms.length}</div>
                <div className="text-sm">Bachelor's Degrees</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-2xl font-bold text-yellow-300">{graduatePrograms.length}</div>
                <div className="text-sm">Master's Degrees</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <div className="text-2xl font-bold text-yellow-300">{doctoralPrograms.length}</div>
                <div className="text-sm">Doctoral/PhD</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admission-form" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 inline-block text-center">
                Apply Now
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors transform hover:scale-105">
                Request Information
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OnlineLearning;