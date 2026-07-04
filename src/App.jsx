import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';

// Animated Rich Background Leaves Component
const BackgroundLeaves = () => {
  // 10 alag-alag petals ki properties (position, size, animation)
  const leaves = [
    { id: 1, classes: "top-[-5%] left-[-5%] w-64 h-64 opacity-[0.08]", anim: { y: [0, -20, 0], rotate: [-45, -40, -45], duration: 7 } },
    { id: 2, classes: "top-[10%] right-[-5%] w-56 h-56 opacity-[0.06]", anim: { y: [0, 15, 0], rotate: [15, 25, 15], duration: 6 } },
    { id: 3, classes: "bottom-[5%] left-[-2%] w-60 h-60 opacity-[0.07]", anim: { x: [0, 15, 0], rotate: [45, 50, 45], duration: 8 } },
    { id: 4, classes: "bottom-[-10%] right-[5%] w-80 h-80 opacity-[0.05]", anim: { y: [0, -25, 0], rotate: [-10, -5, -10], duration: 9 } },
    { id: 5, classes: "top-[35%] left-[8%] w-32 h-32 opacity-[0.06]", anim: { y: [0, -10, 0], rotate: [60, 65, 60], duration: 5 } },
    { id: 6, classes: "top-[20%] right-[25%] w-24 h-24 opacity-[0.04]", anim: { x: [0, -15, 0], rotate: [-20, -15, -20], duration: 7.5 } },
    { id: 7, classes: "bottom-[30%] right-[15%] w-40 h-40 opacity-[0.05]", anim: { y: [0, 20, 0], rotate: [80, 90, 80], duration: 6.5 } },
    { id: 8, classes: "bottom-[45%] left-[18%] w-20 h-20 opacity-[0.07]", anim: { x: [0, 10, 0], rotate: [120, 130, 120], duration: 5.5 } },
    { id: 9, classes: "top-[5%] left-[45%] w-28 h-28 opacity-[0.04]", anim: { y: [0, 15, 0], rotate: [0, 10, 0], duration: 8.5 } },
    { id: 10, classes: "bottom-[15%] left-[45%] w-36 h-36 opacity-[0.04]", anim: { y: [0, -15, 0], rotate: [-60, -50, -60], duration: 7 } },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {leaves.map((leaf) => (
        <motion.svg
          key={leaf.id}
          animate={{ 
            y: leaf.anim.y || 0, 
            x: leaf.anim.x || 0, 
            rotate: leaf.anim.rotate 
          }}
          transition={{ 
            duration: leaf.anim.duration, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={`absolute text-bloom-primary ${leaf.classes}`}
          viewBox="0 0 200 200" 
          fill="currentColor"
        >
          <path d="M10,100 C10,30 90,10 190,10 C190,90 110,190 10,100 Z" />
        </motion.svg>
      ))}
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bloom-bg font-sans flex flex-col relative">
        {/* Render Rich Background SVGs First */}
        <BackgroundLeaves />
        
        {/* Main Content needs z-index to stay above the leaves and be clickable */}
        <div className="relative z-10 flex flex-col flex-grow">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;