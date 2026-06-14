import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AIInterview from './pages/AIInterview';
import DoubtSolver from './pages/DoubtSolver';
import ResumeBuilder from './pages/ResumeBuilder';
import CodingPractice from './pages/CodingPractice';
import Roadmap from './pages/Roadmap';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="interview" element={<AIInterview />} />
          <Route path="doubt-solver" element={<DoubtSolver />} />
          <Route path="resume" element={<ResumeBuilder />} />
          <Route path="practice" element={<CodingPractice />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
