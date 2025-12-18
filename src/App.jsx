// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './components/LoginPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<div className="p-10 text-center text-2xl font-bold">Welcome to your Feed!</div>} />
      </Routes>
    </Router>
  );
}

export default App;