import logo from './logo.svg';
import './App.css';
import Home from './Home.js';
import { Route, Router, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import DonarLogin from './pages/DonarLogin.js';
import NgoLogin from './pages/NgoLogin.js';
import DonarRegister from './pages/DonarRegister.js';
import NgoRegister from './pages/NgoRegister.js';
import ProfileDashboard from './pages/ProfileDashboard.js';

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donor-login" element={<DonarLogin/>} />
        <Route path="/ngo-login" element={<NgoLogin></NgoLogin>} />
        <Route path="/donor-register" element={<DonarRegister/>} />
        <Route path="/ngo-register" element={<NgoRegister/>} />  
        <Route path="/profile" element={<ProfileDashboard/>} />  
      </Routes>
    </>
  );
}

export default App;
