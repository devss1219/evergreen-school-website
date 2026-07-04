import { motion } from 'framer-motion';

const Admissions = () => {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="mt-12 mb-20 max-w-5xl mx-auto">
      <h1 className="text-5xl font-extrabold text-bloom-dark mb-10 text-center">Join Our Community</h1>
      
      <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col md:flex-row border border-green-50">
        <div className="bg-gradient-to-br from-bloom-dark to-bloom-primary text-white p-12 md:w-2/5 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-6">Admissions 2026</h2>
          <p className="text-green-100 mb-8 text-lg">We are currently accepting applications for the upcoming academic year. Secure your child's future today.</p>
          <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-sm font-bold text-bloom-card mb-1">Help Desk</p>
            <p>+91 98765 43210</p>
          </div>
        </div>
        
        <div className="p-12 md:w-3/5">
          <h3 className="text-2xl font-bold text-bloom-dark mb-6">The Process</h3>
          <div className="space-y-6 text-gray-600">
            <div className="flex gap-4 items-start">
              <span className="bg-bloom-bg text-bloom-primary w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-xl">1</span>
              <div>
                <h4 className="font-bold text-bloom-dark text-lg">Submit Application</h4>
                <p className="text-sm mt-1">Fill out our online application form with the student's details and previous academic records.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="bg-bloom-bg text-bloom-primary w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-xl">2</span>
              <div>
                <h4 className="font-bold text-bloom-dark text-lg">Campus Interaction</h4>
                <p className="text-sm mt-1">Shortlisted candidates will be invited for a brief interaction and a guided campus tour.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="bg-bloom-bg text-bloom-primary w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-xl">3</span>
              <div>
                <h4 className="font-bold text-bloom-dark text-lg">Enrollment</h4>
                <p className="text-sm mt-1">Complete the documentation and fee payment to confirm admission.</p>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full bg-bloom-primary text-white py-4 rounded-full font-bold text-lg hover:bg-bloom-dark transition shadow-lg">
            Start Application
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Admissions;