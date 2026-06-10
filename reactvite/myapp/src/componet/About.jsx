// import Header from './Header';

import {useState} from 'react'

const About =()=>{

    const [email, setEmail]= useState("");

const handleChange =(e)=>{
    setName(e.target.value)
    console.log(e.target.value);
}


    

    return (

       <>
       
        <h1> Counter App </h1>

<input id="name" type="text" className="email" value={email} onChange={handleChange} />




       </>



    )

}
export default About

