import './App.css'
import Button from '@mui/material/Button';
import { HiHome } from "react-icons/hi2";
import Header from './components/Header'
import Footer from './components/Footer'
import Landingpage from './pages/Landingpage'
import Resumegenerator from './pages/Resumegenerator'
import Forms from './pages/Forms'
import History from './pages/History'
import Pnf from './pages/Pnf'
import { Route,Routes } from 'react-router-dom';
function App() {
  
  return (
    <>
    <Header/> 
    <Routes>
    <Route path='' element={<Landingpage/>}/>
    <Route path='/resume-generator' element={<Resumegenerator/>}/>
    <Route path='/form' element={<Forms/>}/>
    <Route path='/history' element={<History/>}/>
    <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
