import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12 mb-20 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl font-extrabold text-bloom-dark">About Evergreen</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Founded in 2005, Evergreen International School has been a beacon of knowledge. We focus on creating a nurturing environment where children are encouraged to question, explore, and grow.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-green-50 hover:shadow-md transition">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-6">🎯</div>
          <h3 className="text-2xl font-bold text-bloom-dark mb-4">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">To provide an innovative educational experience that blends rigorous academics with character development, preparing students to be responsible global citizens.</p>
        </div>
        <div className="bg-gradient-to-br from-bloom-primary to-green-500 text-white p-10 rounded-3xl shadow-lg transform hover:-translate-y-1 transition">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-6">👁️</div>
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-green-50 leading-relaxed">To be a premier institution that inspires lifelong learning, fosters creativity, and cultivates a community of compassionate leaders.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default About;