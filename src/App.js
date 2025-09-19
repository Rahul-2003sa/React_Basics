import './App.css';
import Home from './components/home';
import Header from './components/header';
import Footer from './components/footer';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import DashBoard from './components/dashboard';
import Login from './components/login';
import Signup from './components/signup';
import Gallary from './components/gallary';
import Contactus from './components/contactus';
import Navbar  from './components/navbar';
function App() {
  return (
    <div className="App">
      <Navbar/>
        <Header/>
     <Home/>
    <BrowserRouter>
    <Routes>
      <Route path="/dashboard" element={<DashBoard/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      
      <Route path="/contactus" element={<Contactus/>}></Route>
      <Route path="/gallary" element={<Gallary/>}></Route>

    </Routes>
    
    
  
    <Footer/>
    </BrowserRouter>
    </div>
  );
}

export default App;
