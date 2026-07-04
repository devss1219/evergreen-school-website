import { motion } from 'framer-motion';

const Academics = () => {
  const levels = [
    { title: "Primary School", desc: "Focusing on fundamental skills, creativity, and foundational knowledge.", grade: "Grades 1-5" },
    { title: "Middle School", desc: "Encouraging critical thinking, project-based learning, and exploration.", grade: "Grades 6-8" },
    { title: "High School", desc: "Rigorous academic preparation for board exams and college readiness.", grade: "Grades 9-12" }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12 mb-20">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-bloom-dark mb-6">Academic Excellence</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our curriculum is designed to challenge students intellectually while providing the support they need to succeed.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {levels.map((level, index) => (
          <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-green-50 hover:border-bloom-primary transition">
            <span className="text-xs font-bold text-bloom-primary bg-green-50 px-3 py-1 rounded-full">{level.grade}</span>
            <h3 className="text-2xl font-bold text-bloom-dark mt-4 mb-3">{level.title}</h3>
            <p className="text-gray-600">{level.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Academics;