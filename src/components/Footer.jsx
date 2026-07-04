import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto bg-bloom-dark text-white py-12 px-6 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(19,155,104,0.1)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-bloom-primary rounded-full flex items-center justify-center font-bold text-xl">E</div>
            <span className="text-2xl font-extrabold tracking-wide">EVERGREEN SCHOOL</span>
          </div>
          <p className="text-green-100/70 text-sm max-w-md">
            Empowering students with knowledge, character, and the skills needed to thrive in a modern world. A safe and cheerful environment for holistic growth.
          </p>
        </div>
        
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-lg mb-2 text-bloom-card">Explore</h4>
          <Link to="/about" className="text-green-100/80 hover:text-white text-sm transition">Our History</Link>
          <Link to="/academics" className="text-green-100/80 hover:text-white text-sm transition">Curriculum</Link>
          <Link to="/admissions" className="text-green-100/80 hover:text-white text-sm transition">Admission Process</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-lg mb-2 text-bloom-card">Contact Us</h4>
          <p className="text-green-100/80 text-sm">123 Education Boulevard</p>
          <p className="text-green-100/80 text-sm">info@evergreenschool.edu</p>
          <p className="text-green-100/80 text-sm">+91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;