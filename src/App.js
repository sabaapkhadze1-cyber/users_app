
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home.jsx';
import Users from './pages/users.jsx';
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="app">
       
        <header>
          <div className="logo">My React App</div>
          <nav>
            
            <Link to="/">მთავარი</Link>
            <Link to="/users">მომხმარებლები</Link>
          </nav>
        </header>

        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </main>

        
        <footer>
          <p>© 2024 ყველა უფლება დაცულია. შექმნილია React-ზე.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;