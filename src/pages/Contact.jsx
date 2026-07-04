import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    { icon: <MapPin className="text-bloom-primary" />, title: "Our Campus", detail: "123 Education Boulevard, Green Valley" },
    { icon: <Phone className="text-bloom-primary" />, title: "Phone Number", detail: "+91 98765 43210" },
    { icon: <Mail className="text-bloom-primary" />, title: "Email Support", detail: "info@evergreenschool.edu" },
    { icon: <Clock className="text-bloom-primary" />, title: "Office Hours", detail: "Mon - Sat: 8:00 AM - 3:00 PM" },
  ];

  return (
    <div className="mt-8 lg:mt-16 mb-20 max-w-6xl mx-auto px-2">
      {/* Header Animation */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 lg:mb-16 space-y-3"
      >
        <span className="px-4 py-1.5 bg-green-100 text-bloom-primary rounded-full text-xs font-bold uppercase tracking-wider">
          Connect With Us
        </span>
        <h1 className="text-4xl lg:text-5xl font-extrabold text-bloom-dark">We'd Love to Hear From You</h1>
        <p className="text-gray-600 max-w-md mx-auto text-sm lg:text-base">Have queries about admissions, curriculum, or campus tours? Reach out to our help desk.</p>
      </motion.div>
      
      {/* Responsive Grid Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Contact Info Cards with Container Stagger */}
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
        >
          {contactInfo.map((info, idx) => (
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 120 } }
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              key={idx} 
              className="bg-white p-5 rounded-2xl border border-green-100/50 shadow-sm flex items-start gap-4 transition-all duration-200"
            >
              <div className="bg-bloom-bg p-3 rounded-xl shrink-0">
                {info.icon}
              </div>
              <div>
                <h4 className="font-bold text-bloom-dark text-base mb-0.5">{info.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{info.detail}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Side: Sleek Form with Subtle Elastic Reveal */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.2 }}
          className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-[0_20px_40px_rgba(15,76,58,0.03)] border border-green-50"
        >
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-bloom-dark ml-1">Parent's Name</label>
                <input type="text" className="w-full bg-bloom-bg/60 border border-green-100/30 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-bloom-primary text-gray-700 font-medium text-sm transition" placeholder="John Doe" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-bloom-dark ml-1">Phone Number</label>
                <input type="text" className="w-full bg-bloom-bg/60 border border-green-100/30 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-bloom-primary text-gray-700 font-medium text-sm transition" placeholder="+91 xxxxx xxxxx" />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-bloom-dark ml-1">Email Address</label>
              <input type="email" className="w-full bg-bloom-bg/60 border border-green-100/30 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-bloom-primary text-gray-700 font-medium text-sm transition" placeholder="john@example.com" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-bloom-dark ml-1">Message / Inquiry</label>
              <textarea rows="4" className="w-full bg-bloom-bg/60 border border-green-100/30 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-bloom-primary text-gray-700 font-medium text-sm resize-none transition" placeholder="How can we assist you today?"></textarea>
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="w-full bg-bloom-dark text-white py-4 rounded-full font-bold text-base hover:bg-bloom-primary transition duration-300 shadow-md shadow-green-900/10"
            >
              Send Secure Inquiry
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;