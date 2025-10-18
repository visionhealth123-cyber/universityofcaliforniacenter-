import { BookOpen, Search, Filter, ChevronRight, Users, Clock, Award, Globe } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const courseCategories = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
];

const allCourses = [
  // A
  { name: "Archaeology and Anthropology", category: "A", level: "Undergraduate", duration: "4 years", description: "Study human societies, cultures, and their material remains through time.", school: "School of Arts & Sciences" },
  { name: "Asian and Middle Eastern Studies", category: "A", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of Asian and Middle Eastern languages, cultures, and societies.", school: "School of Arts & Sciences" },
  { name: "Applied Mathematics", category: "A", level: "Graduate", duration: "2 years", description: "Advanced mathematical methods for solving real-world problems.", school: "School of Engineering" },
  { name: "Artificial Intelligence", category: "A", level: "Graduate", duration: "2 years", description: "Cutting-edge research in machine learning and AI systems.", school: "School of Engineering" },
  { name: "Accounting", category: "A", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of financial accounting, auditing, and business finance.", school: "School of Business" },
  { name: "Aerospace Engineering", category: "A", level: "Undergraduate", duration: "4 years", description: "Design and development of aircraft and spacecraft systems.", school: "School of Engineering" },
  { name: "Agricultural Sciences", category: "A", level: "Undergraduate", duration: "4 years", description: "Study of crop production, soil science, and sustainable agriculture.", school: "School of Life Sciences" },
  { name: "American Studies", category: "A", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of American culture, history, and society.", school: "School of Arts & Sciences" },
  { name: "Architecture", category: "A", level: "Undergraduate", duration: "5 years", description: "Design and planning of buildings and urban environments.", school: "School of Engineering" },
  { name: "Art History", category: "A", level: "Undergraduate", duration: "4 years", description: "Study of artistic traditions and cultural expressions throughout history.", school: "School of Arts" },
  { name: "Astronomy", category: "A", level: "Undergraduate", duration: "4 years", description: "Study of celestial objects and phenomena in the universe.", school: "School of Life Sciences" },
  { name: "Athletic Training", category: "A", level: "Undergraduate", duration: "4 years", description: "Prevention, diagnosis, and treatment of sports-related injuries.", school: "School of Health Sciences" },
  
  // B
  { name: "Biochemistry (Molecular and Cellular)", category: "B", level: "Undergraduate", duration: "4 years", description: "Study of chemical processes within and relating to living organisms.", school: "School of Life Sciences" },
  { name: "Biology", category: "B", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of living organisms and their interactions.", school: "School of Life Sciences" },
  { name: "Biomedical Sciences", category: "B", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of human health and disease.", school: "School of Life Sciences" },
  { name: "Business Administration", category: "B", level: "Graduate", duration: "2 years", description: "Comprehensive MBA program for future business leaders.", school: "School of Business" },
  { name: "Bioengineering", category: "B", level: "Undergraduate", duration: "4 years", description: "Application of engineering principles to biological systems.", school: "School of Engineering" },
  { name: "Business Analytics", category: "B", level: "Graduate", duration: "2 years", description: "Advanced data analysis for business decision making.", school: "School of Business" },
  { name: "Biotechnology", category: "B", level: "Graduate", duration: "2 years", description: "Application of biological systems for technological advancement.", school: "School of Life Sciences" },
  { name: "Broadcasting", category: "B", level: "Undergraduate", duration: "4 years", description: "Television, radio, and digital media production and journalism.", school: "School of Arts & Sciences" },
  { name: "Building Construction", category: "B", level: "Undergraduate", duration: "4 years", description: "Construction management and building technology.", school: "School of Engineering" },
  
  // C
  { name: "Chemistry", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of matter, its properties, composition, and reactions.", school: "School of Life Sciences" },
  { name: "Classical Archaeology and Ancient History", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of ancient civilizations through archaeological evidence and historical texts.", school: "School of Arts & Sciences" },
  { name: "Classics", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of ancient Greek and Roman literature, history, and culture.", school: "School of Arts & Sciences" },
  { name: "Classics and Asian and Middle Eastern Studies", category: "C", level: "Undergraduate", duration: "4 years", description: "Combined study of classical antiquity and Asian/Middle Eastern cultures.", school: "School of Arts & Sciences" },
  { name: "Classics and English", category: "C", level: "Undergraduate", duration: "4 years", description: "Joint program combining classical studies with English literature.", school: "School of Arts & Sciences" },
  { name: "Classics and Modern Languages", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of classical antiquity combined with modern language proficiency.", school: "School of Arts & Sciences" },
  { name: "Computer Science", category: "C", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of computational systems and programming.", school: "School of Engineering" },
  { name: "Computer Science and Philosophy", category: "C", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary program combining computing with philosophical inquiry.", school: "School of Engineering" },
  { name: "Civil Engineering", category: "C", level: "Undergraduate", duration: "4 years", description: "Design and construction of infrastructure and public works.", school: "School of Engineering" },
  { name: "Criminal Justice", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of law enforcement, legal systems, and crime prevention.", school: "School of Arts & Sciences" },
  { name: "Cybersecurity", category: "C", level: "Graduate", duration: "2 years", description: "Protection of digital systems and information security.", school: "School of Engineering" },
  { name: "Creative Writing", category: "C", level: "Undergraduate", duration: "4 years", description: "Development of writing skills in fiction, poetry, and non-fiction.", school: "School of Arts & Sciences" },
  { name: "Communications", category: "C", level: "Undergraduate", duration: "4 years", description: "Study of human communication across various media and contexts.", school: "School of Arts & Sciences" },
  { name: "Chemical Engineering", category: "C", level: "Undergraduate", duration: "4 years", description: "Application of chemistry and physics to industrial processes.", school: "School of Engineering" },
  
  // D
  { name: "Data Science", category: "D", level: "Graduate", duration: "2 years", description: "Advanced analytics and machine learning for big data.", school: "School of Engineering" },
  { name: "Digital Media", category: "D", level: "Undergraduate", duration: "4 years", description: "Creative and technical aspects of digital content creation.", school: "School of Arts" },
  { name: "Dentistry", category: "D", level: "Graduate", duration: "4 years", description: "Comprehensive dental education and oral health care.", school: "School of Medicine" },
  { name: "Drama and Theater", category: "D", level: "Undergraduate", duration: "4 years", description: "Performance, directing, and theatrical production.", school: "School of Arts" },
  { name: "Dance", category: "D", level: "Undergraduate", duration: "4 years", description: "Classical and contemporary dance performance and choreography.", school: "School of Arts" },
  { name: "Dietetics", category: "D", level: "Undergraduate", duration: "4 years", description: "Nutrition science and food service management.", school: "School of Health Sciences" },
  
  // E
  { name: "Earth Sciences (Geology)", category: "E", level: "Undergraduate", duration: "4 years", description: "Study of Earth's physical structure, processes, and history.", school: "School of Life Sciences" },
  { name: "Economics and Management", category: "E", level: "Undergraduate", duration: "4 years", description: "Combined study of economic theory and business management.", school: "School of Business" },
  { name: "Engineering Science", category: "E", level: "Undergraduate", duration: "4 years", description: "Broad-based engineering program covering multiple disciplines.", school: "School of Engineering" },
  { name: "English Language and Literature", category: "E", level: "Undergraduate", duration: "4 years", description: "Study of English literature from medieval to contemporary periods.", school: "School of Arts & Sciences" },
  { name: "English and Modern Languages", category: "E", level: "Undergraduate", duration: "4 years", description: "Combined study of English literature and modern foreign languages.", school: "School of Arts & Sciences" },
  { name: "European and Middle Eastern Languages", category: "E", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of European and Middle Eastern linguistic traditions.", school: "School of Arts & Sciences" },
  { name: "Environmental Science", category: "E", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of environmental systems and sustainability.", school: "School of Life Sciences" },
  { name: "Electrical Engineering", category: "E", level: "Undergraduate", duration: "4 years", description: "Study of electrical systems, electronics, and power generation.", school: "School of Engineering" },
  { name: "Education", category: "E", level: "Graduate", duration: "2 years", description: "Advanced study in teaching methods and educational leadership.", school: "School of Education" },
  { name: "Exercise Science", category: "E", level: "Undergraduate", duration: "4 years", description: "Study of human movement and physical fitness.", school: "School of Health Sciences" },
  { name: "Entrepreneurship", category: "E", level: "Graduate", duration: "2 years", description: "Business creation and innovation management.", school: "School of Business" },
  
  // F
  { name: "Fine Art", category: "F", level: "Undergraduate", duration: "4 years", description: "Creative practice in visual arts including painting, sculpture, and digital media.", school: "School of Arts" },
  { name: "Foundation Year (Chemistry, Engineering and Materials Science)", category: "F", level: "Foundation", duration: "1 year", description: "Preparatory program for science and engineering studies.", school: "Foundation Programs" },
  { name: "Foundation Year (Humanities)", category: "F", level: "Foundation", duration: "1 year", description: "Preparatory program for humanities and social sciences.", school: "Foundation Programs" },
  { name: "Foundation Year (Law)", category: "F", level: "Foundation", duration: "1 year", description: "Preparatory program for legal studies.", school: "Foundation Programs" },
  { name: "Foundation Year (PPE)", category: "F", level: "Foundation", duration: "1 year", description: "Preparatory program for Philosophy, Politics and Economics.", school: "Foundation Programs" },
  { name: "Finance", category: "F", level: "Graduate", duration: "2 years", description: "Advanced study of financial markets and corporate finance.", school: "School of Business" },
  { name: "Film Studies", category: "F", level: "Undergraduate", duration: "4 years", description: "Cinema history, theory, and production techniques.", school: "School of Arts" },
  { name: "Fashion Design", category: "F", level: "Undergraduate", duration: "4 years", description: "Creative design and fashion industry business.", school: "School of Arts" },
  { name: "Forensic Science", category: "F", level: "Undergraduate", duration: "4 years", description: "Scientific methods applied to criminal investigation.", school: "School of Life Sciences" },
  { name: "French", category: "F", level: "Undergraduate", duration: "4 years", description: "French language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  
  // G
  { name: "Geography", category: "G", level: "Undergraduate", duration: "4 years", description: "Study of Earth's landscapes, environments, and human-environment interactions.", school: "School of Arts & Sciences" },
  { name: "Global Studies", category: "G", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of global issues and international relations.", school: "School of Arts & Sciences" },
  { name: "Graphic Design", category: "G", level: "Undergraduate", duration: "4 years", description: "Visual communication and digital design.", school: "School of Arts" },
  { name: "German", category: "G", level: "Undergraduate", duration: "4 years", description: "German language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  { name: "Genetics", category: "G", level: "Graduate", duration: "2 years", description: "Advanced study of heredity and genetic engineering.", school: "School of Life Sciences" },
  { name: "Game Design", category: "G", level: "Undergraduate", duration: "4 years", description: "Video game development and interactive media.", school: "School of Engineering" },
  
  // H
  { name: "History", category: "H", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of human past from ancient to modern times.", school: "School of Arts & Sciences" },
  { name: "History (Ancient and Modern)", category: "H", level: "Undergraduate", duration: "4 years", description: "Combined study of ancient civilizations and modern historical periods.", school: "School of Arts & Sciences" },
  { name: "History and Economics", category: "H", level: "Undergraduate", duration: "4 years", description: "Joint program combining historical analysis with economic theory.", school: "School of Arts & Sciences" },
  { name: "History and English", category: "H", level: "Undergraduate", duration: "4 years", description: "Combined study of historical periods and English literature.", school: "School of Arts & Sciences" },
  { name: "History and Modern Languages", category: "H", level: "Undergraduate", duration: "4 years", description: "Historical study combined with modern language proficiency.", school: "School of Arts & Sciences" },
  { name: "History and Politics", category: "H", level: "Undergraduate", duration: "4 years", description: "Joint program examining historical and political developments.", school: "School of Arts & Sciences" },
  { name: "History of Art", category: "H", level: "Undergraduate", duration: "4 years", description: "Study of artistic traditions and cultural expressions throughout history.", school: "School of Arts" },
  { name: "Human Sciences", category: "H", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of human behavior and society.", school: "School of Arts & Sciences" },
  { name: "Health Sciences", category: "H", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of health care and medical sciences.", school: "School of Health Sciences" },
  { name: "Hospitality Management", category: "H", level: "Undergraduate", duration: "4 years", description: "Hotel, restaurant, and tourism industry management.", school: "School of Business" },
  { name: "Human Resources", category: "H", level: "Graduate", duration: "2 years", description: "Personnel management and organizational development.", school: "School of Business" },
  
  // I
  { name: "International Relations", category: "I", level: "Undergraduate", duration: "4 years", description: "Study of global politics, diplomacy, and international affairs.", school: "School of Arts & Sciences" },
  { name: "Information Systems", category: "I", level: "Graduate", duration: "2 years", description: "Management and design of information technology systems.", school: "School of Engineering" },
  { name: "Industrial Engineering", category: "I", level: "Undergraduate", duration: "4 years", description: "Optimization of complex processes and systems.", school: "School of Engineering" },
  { name: "Interior Design", category: "I", level: "Undergraduate", duration: "4 years", description: "Space planning and interior architectural design.", school: "School of Arts" },
  { name: "Italian", category: "I", level: "Undergraduate", duration: "4 years", description: "Italian language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  
  // J
  { name: "Journalism", category: "J", level: "Undergraduate", duration: "4 years", description: "Professional training in news reporting and media communication.", school: "School of Arts & Sciences" },
  { name: "Japanese", category: "J", level: "Undergraduate", duration: "4 years", description: "Japanese language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  { name: "Jewish Studies", category: "J", level: "Undergraduate", duration: "4 years", description: "Jewish history, culture, and religious traditions.", school: "School of Arts & Sciences" },
  
  // K
  { name: "Kinesiology", category: "K", level: "Undergraduate", duration: "4 years", description: "Study of human movement and exercise science.", school: "School of Health Sciences" },
  { name: "Korean", category: "K", level: "Undergraduate", duration: "4 years", description: "Korean language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  
  // L
  { name: "Law (Jurisprudence)", category: "L", level: "Undergraduate", duration: "3 years", description: "Comprehensive study of legal principles and jurisprudence.", school: "School of Law" },
  { name: "Linguistics", category: "L", level: "Undergraduate", duration: "4 years", description: "Scientific study of language structure and development.", school: "School of Arts & Sciences" },
  { name: "Library Science", category: "L", level: "Graduate", duration: "2 years", description: "Information management and library administration.", school: "School of Arts & Sciences" },
  { name: "Latin American Studies", category: "L", level: "Undergraduate", duration: "4 years", description: "Study of Latin American cultures, history, and societies.", school: "School of Arts & Sciences" },
  
  // M
  { name: "Materials Science", category: "M", level: "Undergraduate", duration: "4 years", description: "Study of materials properties and their applications in technology.", school: "School of Engineering" },
  { name: "Mathematics", category: "M", level: "Undergraduate", duration: "4 years", description: "Pure and applied mathematics from foundations to advanced topics.", school: "School of Engineering" },
  { name: "Mathematics and Computer Science", category: "M", level: "Undergraduate", duration: "4 years", description: "Combined study of mathematical theory and computational methods.", school: "School of Engineering" },
  { name: "Mathematics and Philosophy", category: "M", level: "Undergraduate", duration: "4 years", description: "Joint program exploring mathematical and philosophical reasoning.", school: "School of Engineering" },
  { name: "Mathematics and Statistics", category: "M", level: "Undergraduate", duration: "4 years", description: "Mathematical foundations with statistical analysis and modeling.", school: "School of Engineering" },
  { name: "Medicine", category: "M", level: "Undergraduate", duration: "6 years", description: "Comprehensive medical education leading to medical practice.", school: "School of Medicine" },
  { name: "Medicine (graduate entry)", category: "M", level: "Graduate", duration: "4 years", description: "Accelerated medical program for graduates.", school: "School of Medicine" },
  { name: "Modern Languages", category: "M", level: "Undergraduate", duration: "4 years", description: "Study of contemporary world languages and cultures.", school: "School of Arts & Sciences" },
  { name: "Modern Languages and Linguistics", category: "M", level: "Undergraduate", duration: "4 years", description: "Combined study of modern languages and linguistic theory.", school: "School of Arts & Sciences" },
  { name: "Music", category: "M", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of musical theory, history, and performance.", school: "School of Arts" },
  { name: "Mechanical Engineering", category: "M", level: "Undergraduate", duration: "4 years", description: "Design and analysis of mechanical systems and machines.", school: "School of Engineering" },
  { name: "Marketing", category: "M", level: "Graduate", duration: "2 years", description: "Advanced marketing strategy and consumer behavior.", school: "School of Business" },
  { name: "Marine Biology", category: "M", level: "Undergraduate", duration: "4 years", description: "Study of ocean life and marine ecosystems.", school: "School of Life Sciences" },
  { name: "Microbiology", category: "M", level: "Undergraduate", duration: "4 years", description: "Study of microscopic organisms and their applications.", school: "School of Life Sciences" },
  { name: "Media Studies", category: "M", level: "Undergraduate", duration: "4 years", description: "Analysis of media, communication, and digital culture.", school: "School of Arts & Sciences" },
  
  // N
  { name: "Neuroscience", category: "N", level: "Graduate", duration: "2 years", description: "Advanced study of the nervous system and brain function.", school: "School of Life Sciences" },
  { name: "Nursing", category: "N", level: "Undergraduate", duration: "4 years", description: "Comprehensive nursing education and patient care.", school: "School of Health Sciences" },
  { name: "Nutrition", category: "N", level: "Undergraduate", duration: "4 years", description: "Study of food science and human nutrition.", school: "School of Health Sciences" },
  { name: "Nuclear Engineering", category: "N", level: "Undergraduate", duration: "4 years", description: "Nuclear technology and radiation applications.", school: "School of Engineering" },
  
  // O
  { name: "Oriental Studies", category: "O", level: "Undergraduate", duration: "4 years", description: "Study of Eastern languages, cultures, and civilizations.", school: "School of Arts & Sciences" },
  { name: "Occupational Therapy", category: "O", level: "Graduate", duration: "3 years", description: "Rehabilitation and therapeutic intervention.", school: "School of Health Sciences" },
  { name: "Operations Management", category: "O", level: "Graduate", duration: "2 years", description: "Business operations and supply chain management.", school: "School of Business" },
  { name: "Oceanography", category: "O", level: "Undergraduate", duration: "4 years", description: "Study of ocean systems and marine environments.", school: "School of Life Sciences" },
  
  // P
  { name: "Philosophy and Modern Languages", category: "P", level: "Undergraduate", duration: "4 years", description: "Combined study of philosophical inquiry and modern languages.", school: "School of Arts & Sciences" },
  { name: "Philosophy, Politics and Economics (PPE)", category: "P", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary program combining three key social sciences.", school: "School of Arts & Sciences" },
  { name: "Philosophy and Theology", category: "P", level: "Undergraduate", duration: "4 years", description: "Joint study of philosophical and theological traditions.", school: "School of Arts & Sciences" },
  { name: "Physics", category: "P", level: "Undergraduate", duration: "4 years", description: "Study of matter, energy, and the fundamental laws of nature.", school: "School of Life Sciences" },
  { name: "Physics and Philosophy", category: "P", level: "Undergraduate", duration: "4 years", description: "Combined study of physical sciences and philosophical inquiry.", school: "School of Life Sciences" },
  { name: "Psychology (Experimental)", category: "P", level: "Undergraduate", duration: "4 years", description: "Scientific study of human behavior and mental processes.", school: "School of Arts & Sciences" },
  { name: "Psychology, Philosophy and Linguistics", category: "P", level: "Undergraduate", duration: "4 years", description: "Interdisciplinary study of mind, language, and thought.", school: "School of Arts & Sciences" },
  { name: "Political Science", category: "P", level: "Undergraduate", duration: "4 years", description: "Study of government systems, political behavior, and public policy.", school: "School of Arts & Sciences" },
  { name: "Pharmacy", category: "P", level: "Graduate", duration: "4 years", description: "Pharmaceutical sciences and clinical pharmacy practice.", school: "School of Medicine" },
  { name: "Photography", category: "P", level: "Undergraduate", duration: "4 years", description: "Artistic and commercial photography techniques.", school: "School of Arts" },
  { name: "Public Health", category: "P", level: "Graduate", duration: "2 years", description: "Community health and disease prevention.", school: "School of Health Sciences" },
  { name: "Physical Therapy", category: "P", level: "Graduate", duration: "3 years", description: "Rehabilitation and movement therapy.", school: "School of Health Sciences" },
  
  // Q
  { name: "Quantitative Finance", category: "Q", level: "Graduate", duration: "2 years", description: "Mathematical modeling in financial markets.", school: "School of Business" },
  
  // R
  { name: "Religion and Asian and Middle Eastern Studies", category: "R", level: "Undergraduate", duration: "4 years", description: "Combined study of religious traditions and regional studies.", school: "School of Arts & Sciences" },
  { name: "Robotics Engineering", category: "R", level: "Graduate", duration: "2 years", description: "Design and programming of robotic systems.", school: "School of Engineering" },
  { name: "Russian", category: "R", level: "Undergraduate", duration: "4 years", description: "Russian language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  { name: "Recreation Management", category: "R", level: "Undergraduate", duration: "4 years", description: "Parks, recreation, and leisure services management.", school: "School of Health Sciences" },
  
  // S
  { name: "Sociology", category: "S", level: "Undergraduate", duration: "4 years", description: "Study of human society and social relationships.", school: "School of Arts & Sciences" },
  { name: "Statistics", category: "S", level: "Graduate", duration: "2 years", description: "Advanced statistical methods and data analysis.", school: "School of Engineering" },
  { name: "Software Engineering", category: "S", level: "Graduate", duration: "2 years", description: "Advanced software development and system design.", school: "School of Engineering" },
  { name: "Spanish", category: "S", level: "Undergraduate", duration: "4 years", description: "Spanish language, literature, and cultural studies.", school: "School of Arts & Sciences" },
  { name: "Social Work", category: "S", level: "Graduate", duration: "2 years", description: "Professional social services and community intervention.", school: "School of Arts & Sciences" },
  { name: "Sports Management", category: "S", level: "Undergraduate", duration: "4 years", description: "Business and management in sports industry.", school: "School of Business" },
  { name: "Supply Chain Management", category: "S", level: "Graduate", duration: "2 years", description: "Global logistics and supply chain optimization.", school: "School of Business" },
  
  // T
  { name: "Theology and Religion", category: "T", level: "Undergraduate", duration: "4 years", description: "Study of religious beliefs, practices, and traditions.", school: "School of Arts & Sciences" },
  { name: "Theater Arts", category: "T", level: "Undergraduate", duration: "4 years", description: "Comprehensive study of dramatic arts and performance.", school: "School of Arts" },
  { name: "Tourism Management", category: "T", level: "Undergraduate", duration: "4 years", description: "Travel industry management and hospitality services.", school: "School of Business" },
  { name: "Translation Studies", category: "T", level: "Graduate", duration: "2 years", description: "Professional translation and interpretation.", school: "School of Arts & Sciences" },
  
  // U
  { name: "Urban Planning", category: "U", level: "Graduate", duration: "2 years", description: "City planning and sustainable urban development.", school: "School of Engineering" },
  
  // V
  { name: "Veterinary Medicine", category: "V", level: "Graduate", duration: "4 years", description: "Animal health care and veterinary practice.", school: "School of Medicine" },
  { name: "Visual Arts", category: "V", level: "Undergraduate", duration: "4 years", description: "Painting, sculpture, and mixed media arts.", school: "School of Arts" },
  
  // W
  { name: "Web Development", category: "W", level: "Graduate", duration: "2 years", description: "Advanced web technologies and full-stack development.", school: "School of Engineering" },
  { name: "Women's Studies", category: "W", level: "Undergraduate", duration: "4 years", description: "Gender studies and feminist theory.", school: "School of Arts & Sciences" },
  
  // X
  { name: "X-ray Technology", category: "X", level: "Undergraduate", duration: "2 years", description: "Medical imaging and radiologic technology.", school: "School of Health Sciences" },
  
  // Y
  { name: "Yoga Therapy", category: "Y", level: "Graduate", duration: "2 years", description: "Therapeutic applications of yoga and mindfulness.", school: "School of Health Sciences" },
  
  // Z
  { name: "Zoology", category: "Z", level: "Undergraduate", duration: "4 years", description: "Study of animal biology and behavior.", school: "School of Life Sciences" },
];

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = allCourses.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const coursesByCategory = courseCategories.reduce((acc, category) => {
    acc[category] = filteredCourses.filter(course => course.category === category);
    return acc;
  }, {} as Record<string, typeof allCourses>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <BookOpen className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Course Catalog
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Explore our comprehensive range of undergraduate and graduate programs. 
              Discover your passion and build the foundation for your future success.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Levels</option>
                <option value="Foundation">Foundation</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Categories</option>
                {courseCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Category Navigation */}
          <div className="mt-8">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'All' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {courseCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Listings */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {selectedCategory === 'All' ? (
            // Show all categories
            courseCategories.map(category => {
              const categoryCourses = coursesByCategory[category];
              if (categoryCourses.length === 0) return null;

              return (
                <div key={category} className="mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-blue-600 pb-2">
                    {category}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryCourses.map((course, index) => (
                      <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              course.level === 'Undergraduate' ? 'bg-blue-100 text-blue-800' :
                              course.level === 'Graduate' ? 'bg-purple-100 text-purple-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {course.level}
                            </span>
                            <span className="text-gray-500 text-sm">{course.duration}</span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {course.name}
                          </h3>
                          
                          <p className="text-gray-600 mb-4 leading-relaxed">
                            {course.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-blue-600 font-medium">{course.school}</span>
                            <Link 
                              to="/admission-form" 
                              state={{ selectedProgram: course.name }}
                              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 inline-flex items-center"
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
              );
            })
          ) : (
            // Show selected category
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-blue-600 pb-2">
                {selectedCategory === 'All' ? 'All Courses' : `Category ${selectedCategory}`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          course.level === 'Undergraduate' ? 'bg-blue-100 text-blue-800' :
                          course.level === 'Graduate' ? 'bg-purple-100 text-purple-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {course.level}
                        </span>
                        <span className="text-gray-500 text-sm">{course.duration}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {course.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {course.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-blue-600 font-medium">{course.school}</span>
                        <Link 
                          to="/admission-form" 
                          state={{ selectedProgram: course.name }}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 inline-flex items-center"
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
          )}

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">{allCourses.length}+</div>
              <div className="text-blue-100">Total Courses</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">8</div>
              <div className="text-blue-100">Schools & Colleges</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">98%</div>
              <div className="text-blue-100">Graduate Employment</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-yellow-300 mb-2 group-hover:scale-110 transition-transform">15:1</div>
              <div className="text-blue-100">Student-Faculty Ratio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Ready to Apply?</h3>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Take the next step in your academic journey. Our admissions team is here 
              to help you find the perfect program for your goals. Contact us at info@universityofcalifornia.center
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
                Apply Now
              </button>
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

export default Courses;