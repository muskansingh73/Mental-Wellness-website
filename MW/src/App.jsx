
import './App.css'
import NavBar from './Components/NavBar';
import Hero from './Components/Hero';
import Services from './Components/Services';
import About from './Components/About';
import WorkingStep from './Components/WorkingStep';
import Pricing from './Components/Pricing';
import Testimonial from './Components/Testimonial';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import MainTherapist from './Therapist/MainTherapist';
import Login from './Components/Login';
import Signup from './Components/Signup';
import TherapistFinal from './Components/Therapist/TherapistMain';
import TherapyPage from './Components/TherapistPage';
import Doctors from './Components/Doctors/Doctors';
import DoctorsDetails from './Components/Doctors/DoctorsDetails';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Dream } from './Components/Dream';
// import ChatApi from "./Components/Chats/ChatApi"
function App() {

  return (
    <div className="font-primary overflow-x-hidden">

     
      
      <NavBar />
      <Routes>
        <Route path='/' element = {<Hero />} />
        <Route path='/login' element= {<Login />} />
        <Route path='/register' element= {<Signup />}/>
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorsDetails />} />
        {/* <Route path='/booknow' element = {<TherapistFinal /> }/> */}
        <Route path='/audiovideotherapy' element = {<TherapyPage />} />
      </Routes>

      
      <Services />
      <About />
      <WorkingStep />
      <Pricing />
      <Testimonial />
      <Contact />
      <Footer /> 
      {/* <ChatApi /> */}

      

      

      
    </div>
  )
}

export default App
