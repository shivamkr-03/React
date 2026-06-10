import {Link} from 'react-router-dom'
// import React from 'react'

const Navbar =()=>{

    return (
        <>
        <ul className="nav">
  <li className="nav-item">
    <Link className="nav-link " to="/">Home</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="/functional">Functional</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="/classBased">ClassBased</Link>
  </li>
 

 <li className="nav-item">
    <Link className="nav-link" to="/about">About</Link>
  </li>

</ul>
</>
    )
}

export default Navbar