 // import { useState } from 'react'
 // import reactLogo from './assets/react.svg'
 // import viteLogo from '/vite.svg'
 // import './App.css'
 // 
 // import Navbar from './components/Navbar/Navbar'
 // import { Route, Routes } from 'react-router-dom'
 // import Home from './pages/Home/Home'
 // import Cart from './pages/Cart/Cart'
 // import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
 // import Footer from './components/Footer/Footer'
 // import LoginPopup from './components/LoginPopup/LoginPopup'

 // function App() {
 //  
 //  const [showLogin,setShowLogin]=useState(false);
 //   return (
 //     <>
 //     {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
 //     <div className='app'>
 //       <Navbar setShowLogin={setShowLogin} />
 //       <Routes setShowLogin={setShowLogin}>
 //         <Route path='/' element={<Home />} />
 //         <Route path='/cart' element={<Cart />} />
 //        <Route path='/order/:orderId' element={<PlaceOrder />} />
 //       </Routes>
 //       <Footer />
 //     </div>
 //    
 //     </>
 //   )
 // }
 // 
 // export default App
 //  new code
 import React, { useContext } from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import { StoreContext } from './components/context/StoreContext';

function App() {
  const { showLogin, setShowLogin } = useContext(StoreContext);

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
