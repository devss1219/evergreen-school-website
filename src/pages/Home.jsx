import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between mt-6 lg:mt-16 gap-12 lg:gap-16 mb-20 px-2">
      {/* Left Column */}
      <motion.div 
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60 }}
        className="w-full lg:w-1/2 space-y-6 text-center lg:text-left"
      >
        <span className="inline-block px-4 py-1.5 bg-white text-bloom-primary rounded-full text-xs font-bold border border-green-100 shadow-sm">
          Admissions Open for 2026-27 ✨
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-bloom-dark leading-[1.15] tracking-tight">
          Shape your future with <span className="text-bloom-primary">excellence</span> and care.
        </h1>
        
        <p className="text-gray-600 text-base lg:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
          Our modern campus provides a vibrant, safe, and engaging environment where students discover their passions and achieve academic brilliance.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
          <Link to="/admissions" className="w-full sm:w-auto bg-bloom-primary text-white text-center px-8 py-3.5 rounded-full font-bold shadow-lg shadow-green-200 hover:scale-105 transition transform">
            Apply for Admission
          </Link>
          <Link to="/about" className="w-full sm:w-auto bg-white text-bloom-dark border-2 border-green-100 text-center px-8 py-3.5 rounded-full font-bold hover:bg-green-50 transition">
            Discover Campus
          </Link>
        </div>

        <div className="flex justify-center lg:justify-start gap-3 pt-4 text-xs sm:text-sm text-gray-500 font-medium flex-wrap">
          <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-sm"><CheckCircle2 size={16} className="text-bloom-primary" /> Smart Classes</span>
          <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-sm"><CheckCircle2 size={16} className="text-bloom-primary" /> Expert Faculty</span>
          <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-sm"><CheckCircle2 size={16} className="text-bloom-primary" /> Sports Arena</span>
        </div>
      </motion.div>

      {/* Right Column (Notice Board Widget) */}
      <motion.div 
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60, delay: 0.1 }}
        className="w-full lg:w-1/2 bg-white p-4 sm:p-5 rounded-[2.5rem] shadow-xl"
      >
        <div className="bg-gradient-to-br from-bloom-primary to-green-400 p-6 sm:p-10 rounded-[2rem] text-white">
          <div className="flex justify-between items-center mb-6">
            <p className="text-xs font-bold tracking-widest opacity-90">LATEST UPDATES</p>
            <span className="bg-white/20 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-sm">April 2026</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold mb-6">Notice Board</h3>
          
          <div className="space-y-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-white/30 hover:bg-white/30 transition cursor-pointer">
              <p className="text-[10px] font-bold opacity-90 mb-1 text-bloom-dark uppercase tracking-wider">Upcoming Event</p>
              <p className="font-bold text-base sm:text-lg">Annual Science Exhibition</p>
              <p className="text-xs sm:text-sm opacity-80 mt-1">Join us on 15th May at the Main Auditorium.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-white/30 hover:bg-white/30 transition cursor-pointer">
              <p className="text-[10px] font-bold opacity-90 mb-1 text-bloom-dark uppercase tracking-wider">Exam Alert</p>
              <p className="font-bold text-base sm:text-lg">Mid-Term Schedules Released</p>
              <p className="text-xs sm:text-sm opacity-80 mt-1">Check the student portal for detailed timetables.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;