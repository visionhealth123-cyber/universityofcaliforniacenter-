import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Academics from './pages/Academics';
import GraduatePrograms from './pages/GraduatePrograms';
import UndergraduatePrograms from './pages/UndergraduatePrograms';
import PhDPrograms from './pages/PhDPrograms';
import OnlineLearning from './pages/OnlineLearning';
import Research from './pages/Research';
import Admissions from './pages/Admissions';
import CampusLife from './pages/CampusLife';
import About from './pages/About';
import Courses from './pages/Courses';
import AdmissionForm from './pages/AdmissionForm';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/graduate-programs" element={<GraduatePrograms />} />
          <Route path="/undergraduate-programs" element={<UndergraduatePrograms />} />
          <Route path="/phd-programs" element={<PhDPrograms />} />
          <Route path="/online-learning" element={<OnlineLearning />} />
          <Route path="/research" element={<Research />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/campus-life" element={<CampusLife />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admission-form" element={<AdmissionForm />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;