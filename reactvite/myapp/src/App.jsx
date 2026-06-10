import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';


import Home from './componet/Home'
import Header from  './componet/Header';
import ClassBasedComponent from './componet/ClassBasedComponent'
import FunctionalClassBased from './componet/FunctionalClassBased'
import Navbar from './componet/Navbar';
import About from './componet/About';




function App() {
  

  return (
    <>
    {/* <h1>Hello React</h1> */}
    {/* <Home /> */}
    {/* <ClassBasedComponent /> */}
{/* <FunctionalClassBased/> */}


        

<BrowserRouter>
<Navbar />
<Routes>
    <Route path="/" element={<Home/> } />
    <Route path="/about" element={<About/> } />
    <Route path="/functional" element={<FunctionalClassBased />
     } />
  <Route path="/classBased" element={<ClassBasedComponent />} />



</Routes>
</BrowserRouter>


     
    </>
  )
}

export default App
