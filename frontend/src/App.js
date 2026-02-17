 //import logo from './logo.svg';
import './App.css';
import Home from './Home.js';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import DonarLogin from './pages/DonarLogin.js';
import NgoLogin from './pages/NgoLogin.js';
import DonarRegister from './pages/DonarRegister.js';
import NgoRegister from './pages/NgoRegister.js';
import ProfileDashboard from './pages/ProfileDashboard.js';
import AddDonation from './pages/AddDonation.js';
import GetDonations from './pages/Getdonations.js';
import Viewdonations from './pages/Viewdonations.js';

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/donor-login" element={<DonarLogin></DonarLogin>} />
        <Route path="/ngo-login" element={<NgoLogin></NgoLogin>} />
        <Route path="/donor-register" element={<DonarRegister></DonarRegister>} />
        <Route path="/ngo-register" element={<NgoRegister></NgoRegister>} />
        <Route path="/profile" element={<ProfileDashboard></ProfileDashboard>} />  
        <Route path="/add-donation" element={<AddDonation></AddDonation>} />
        <Route path='/my-donations' element={<GetDonations/>}/>
        <Route path='/all-donations' element={<Viewdonations/>}/>
      </Routes>
    </>
  );
}

export default App;
