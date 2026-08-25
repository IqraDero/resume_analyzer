import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Analyzer from './pages/Analyzer.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-paper">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyzer" element={<Analyzer />} />
          </Routes>
        </main>
        <footer className="border-t border-line py-8 mt-auto">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-soft">
            <span className="font-display font-semibold text-ink">ResumeAI</span>
            <span>Built for the React internship assignment. Not affiliated with any employer.</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
