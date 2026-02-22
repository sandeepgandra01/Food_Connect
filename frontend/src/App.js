import './App.css';
import Home from './Home.js';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import DonarLogin from './pages/DonarLogin.js';
import NgoLogin from './pages/NgoLogin.js';
import DonarRegister from './pages/DonarRegister.js';
import NgoRegister from './pages/NgoRegister.js';
import ProfileDashboard from './pages/ProfileDashboard.js';
import AddDonation from './pages/AddDonation.js';
import GetDonations from './pages/Getdonations.js';
import Viewdonations from './pages/Viewdonations.js';
import Adminlogin from './pages/Adminlogin.js';
import Admindashboard from './pages/Admindashboard.js';
import Accepteddonations from './pages/Accepteddonations.js';
// import Admindashboard from './pages/Admindashboard.js';


/* 🔹 This component decides when to show navbar */
function LayoutController() {

  const location = useLocation();

  // pages where navbar should NOT appear
  const dashboardRoutes = [
    "/profile",
    "/add-donation",
    "/my-donations",
    "/all-donations"
  ];

  const hideNavbar = dashboardRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/donor-login" element={<DonarLogin />} />
        <Route path="/ngo-login" element={<NgoLogin />} />
        <Route path="/donor-register" element={<DonarRegister />} />
        <Route path="/ngo-register" element={<NgoRegister />} />

        {/* Dashboard Pages (No Navbar) */}
        <Route path="/profile" element={<ProfileDashboard />} />
        <Route path="/add-donation" element={<AddDonation />} />
        <Route path="/my-donations" element={<GetDonations />} />
        <Route path="/all-donations" element={<Viewdonations />} />
        <Route path='/accepted-donations' element={<Accepteddonations/>}/>
        <Route path='/admin-login' element={<Adminlogin/>} />
        {/* <Route path='/admin-dashboard' element={<Admindashboard/>} /> */}
        <Route path='/admin-dashboard' element={<Admindashboard/>} />
      </Routes>
    </>
  );
}


function App() {
  return <LayoutController />;
}

export default App;
