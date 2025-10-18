import { Calendar, Clock, ArrowRight } from 'lucide-react';

const newsItems = [
  {
    category: "Research",
    title: "UC Center Receives $50M Grant for Climate Change Research",
    excerpt: "New interdisciplinary program will focus on sustainable solutions and environmental policy.",
    date: "Dec 15, 2024",
    time: "2 min read",
    image: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    category: "Academics",
    title: "New Data Science Program Launches Spring 2025",
    excerpt: "Cutting-edge curriculum combines machine learning, statistics, and real-world applications.",
    date: "Dec 12, 2024", 
    time: "3 min read",
    image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  },
  {
    category: "Campus Life",
    title: "New Student Center Opens with State-of-the-Art Facilities",
    excerpt: "Modern spaces for collaboration, dining, and recreation enhance campus experience.",
    date: "Dec 10, 2024",
    time: "4 min read", 
    image: "https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
  }
];

const upcomingEvents = [
  {
    date: "JAN 15",
    title: "Spring Semester Begins",
    time: "8:00 AM",
    location: "Campus Wide"
  },
  {
    date: "JAN 20",
    title: "Research Symposium 2025",
    time: "9:00 AM - 5:00 PM", 
    location: "Convention Center"
  },
  {
    date: "FEB 1",
    title: "Career Fair",
    time: "10:00 AM - 4:00 PM",
    location: "Student Union"
  },
  {
    date: "FEB 14",
    title: "Graduate School Info Session",
    time: "6:00 PM - 8:00 PM",
    location: "Lecture Hall A"
  }
];

const NewsEvents = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
                View All News | Contact: info@universityofcalifornia.center
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
            
            <div className="space-y-8">
              {newsItems.map((item, index) => (
                <article key={index} className="group cursor-pointer">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="sm:w-48 sm:flex-shrink-0">
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <img 
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                          {item.category}
                        </span>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {item.date}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {item.time}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Events Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium text-sm inline-flex items-center">
                View Calendar
                <ArrowRight className="ml-1 h-3 w-3" />
              </a>
            </div>
            
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="text-center min-w-[60px]">
                      <div className="bg-blue-600 text-white text-xs font-bold py-1 px-2 rounded-t">
                        {event.date.split(' ')[0]}
                      </div>
                      <div className="bg-blue-700 text-white text-sm font-bold py-1 px-2 rounded-b">
                        {event.date.split(' ')[1]}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                      <p className="text-sm text-gray-600 mb-1">{event.time}</p>
                      <p className="text-sm text-gray-500">{event.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;