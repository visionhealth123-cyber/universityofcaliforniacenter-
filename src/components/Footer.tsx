import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import UCCentreLogo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* University Info */}
          <div>
            <div className="mb-6">
              <UCCentreLogo className="h-10 w-auto" textColor="text-white" />
            </div>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Leading the way in higher education, research excellence, and community engagement.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Academics */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Academics</h4>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#" className="hover:text-white transition-colors">Schools & Colleges</a></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">Course Catalog</Link></li>
              <li><Link to="/graduate-programs" className="hover:text-white transition-colors">Graduate Programs</Link></li>
              <li><Link to="/undergraduate-programs" className="hover:text-white transition-colors">Undergraduate Programs</Link></li>
              <li><Link to="/online-learning" className="hover:text-white transition-colors">Online Learning</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Academic Calendar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Libraries</a></li>
            </ul>
          </div>

          {/* Student Life */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Student Life</h4>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#" className="hover:text-white transition-colors">Housing & Dining</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Student Organizations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Recreation & Wellness</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Student Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Campus Safety</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-4 text-blue-100">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 flex-shrink-0" />
                <div>
                  <p>123 University Drive</p>
                  <p>Berkeley, CA 94720</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                <p>(510) 642-6000</p>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                <p>info@universityofcalifornia.center</p>
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Stay Connected</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-blue-800 border border-blue-700 rounded-l-lg 
                           focus:outline-none focus:border-blue-500 text-white placeholder-blue-300"
                />
                <button className="bg-yellow-500 text-blue-900 px-4 py-2 rounded-r-lg font-semibold 
                                 hover:bg-yellow-400 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 mb-4 md:mb-0">
              © 2024 University of California Center. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-blue-200">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
              <a href="#" className="hover:text-white transition-colors">Non-Discrimination</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;