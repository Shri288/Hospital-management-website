// import  { BrowserRouter as Router, Route, Routes,Link} from 'react-router-dom';
// //import Home  from './components/home/Home.jsx'
// import  home2  from './components/home2/home2.jsx'
// import signup from './components/signup/signup.jsx'
// import home from './components/home/home.jsx'
// import aboutus from './components/aboutus/aboutus.jsx'
// import appointment from './components/appointment/appointment.jsx'
// import doctor from './components/doctor/doctor.jsx'
// //import Contactus from './components/contactus/Contactus.jsx';
// import contactus from './components/contactus/contactus.jsx';
// //mport signin from'./components/signin/signin.jsx';
// import services from'./components/services/services.jsx';
// import adminlogin from'./components/adminlogin/adminlogin.jsx';
// //import OutpatientServices from './components/services/outpatient.jsx';
// //import EmergencyCare from './components/services/emergency.jsx';
// //import SurgicalServices from './components/services/surgical.jsx';
// import donation from'./components/donation/donation.jsx';
// //import Adminlogin from'./components/adminlogin/Adminlogin.jsx';
// import phistory from './components/phistory/phistory.jsx';
// import insurance from './components/insurance/insurance.jsx';


// function App() {
//   return (
//     <>
//     <Router>
//     <header>
//             <h1>JVK HOSPITAL</h1>
        
//           <div className="App">
//             {/* Navigation Links */}
            
//         {/* Navigation Links */}
        

//         {/* Routes to different components */}
//         <Routes>
//           <Route path="/" element={<home />} />
//           <Route path="/home2" element={<home2 />} />
//           <Route path='/signup' element={<sign/>}/>
//           <Route path='/aboutus' element={<aboutus/>}/>
//           <Route path='/appoinment' element={<appointment/>}/>
//           <Route path='/doctor' element={<doctor/>}/>
//           <Route path='/contactus' element={<contactus/>}/>
//           <Route path='/services' element={<services/>}/>
//           <Route path='/admin' element={<admin/>}/>
//           <Route path='/phistory' element={<phistory/>}/>
//           <Route path='/insurance' component={<insurance/>} />
//           <Route path='/adminlogin' element={<adminlogin/>}/>


//         </Routes>
//       </div>
//       </header>
//     </Router>

//     </>
//   );
// }

// export default App;


import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/home/home.jsx';
import Home2 from './components/home2/home2.jsx';
import Signup from './components/signup/signup.jsx';
import AboutUs from './components/aboutus/aboutus.jsx';
import Appointment from './components/appointment/appointment.jsx';
import Doctor from './components/doctor/doctor.jsx';
import ContactUs from './components/contactus/contactus.jsx';
import Services from './components/services/services.jsx';
import AdminLogin from './components/adminlogin/adminlogin.jsx';
import Donation from './components/services/donation.jsx';
import PHistory from './components/phistory/phistory.jsx';
import Insurance from './components/services/insurance.jsx';
import Login from './components/doctorlogin/doctorlogin.jsx';
import Medical from './components/services/medical.jsx';
import Emergency from './components/services/emergency.jsx';
import Outpatient from './components/services/outpatient.jsx';
import Surgical from './components/services/surgical.jsx';
import Doctorappointment from './components/doctor/dapp.jsx';
import Patientlogin from './components/patientlogin/patientlogin.jsx';
import Adminpanel from './components/adminhome/adminpanel.jsx';
import Adminhome from './components/adminhome/adminhome.jsx';
import Admininsuranceapply from './components/adminhome/admininsuranceapply.jsx';
import Medicalcheckup from './components/adminhome/medicalcheckup.jsx';
import Admindonation from './components/adminhome/donation.jsx';
import Appdisplay from './components/adminhome/appdisplay.jsx';

import Insuranceapply from './components/insuranceapply/insuranceapply.jsx';

import Dhome from './components/doctorhome/dhome.jsx';
import Pdhistory from './components/doctorhome/pdhistory.jsx';
import Profile from './components/doctorhome/profile.jsx';
import Chatbot from './components/chatbot/chatbot.jsx';

import EmergencyButton from './components/Emergencybutton/emergencybutton.jsx'; // Import Emergency Button










function App() {
  return (
    <Router>
      <header>
        <h1>JVK HOSPITAL</h1>

        <div className="App">
          {/* Routes to different components */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home2" element={<Home2 />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/doctor" element={<Doctor />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/phistory" element={<PHistory />} />
            <Route path="/services/insurance" element={<Insurance />} />
            <Route path="/services/donation" element={<Donation />} />
            <Route path="/patientlogin" element={<Patientlogin />} />
            <Route path="/doctorlogin" element={<Login />} />
            <Route path="/insuranceapply" element={<Insuranceapply />} />

            <Route path="/services/medical" element={<Medical />} />
            <Route path="/services/emergency" element={<Emergency />} />
            <Route path="/services/outpatient" element={<Outpatient />} />
            <Route path="/services/surgical" element={<Surgical />} />
            <Route path="/doctor/dapp" element={<Doctorappointment />} />
            <Route path="/adminhome/appdisplay" element={<Appdisplay />} />
            <Route path="/adminhome/adminhome" element={<Adminhome />} />
            <Route path="/adminhome/admindonation" element={<Admindonation />} />
            <Route path="/adminhome/admininsuranceapply" element={<Admininsuranceapply />} />
            <Route path="/adminhome/medicalcheckup" element={<Medicalcheckup />} />
            <Route path="/adminhome/adminpanel" element={<Adminpanel />} />

            <Route path="/doctorhome/dhome" element={<Dhome />} />
            <Route path="/doctorhome/pdhistory" element={<Pdhistory />} />
            <Route path="/doctorhome/profile" element={<Profile />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/emergencybutton" element={<EmergencyButton />} />














          </Routes>
          <Chatbot />
          <EmergencyButton />

        </div>
      </header>
    </Router>
  );
}

export default App;
