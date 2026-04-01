import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';
import Login from './pages/Login';
import Home from './pages/Home';
import LearnerHome from './pages/LearnerHome';
import MagicProfile from './pages/MagicProfile';
import Match from './pages/Match';
import SolveProblem from './pages/SolveProblem'; // NEW: Import the page

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen font-sans transition-colors duration-500 bg-[#FAFAFA] dark:bg-[#0B0F19]">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/learner-home" element={<LearnerHome />} />
            <Route path="/profile" element={<MagicProfile />} />
            <Route path="/match" element={<Match />} />
            <Route path="/solve" element={<SolveProblem />} /> {/* NEW: Add the route */}
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;