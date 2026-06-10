// import Header from './Header';

import {useState} from 'react'

const Home =()=>{

    const [name, setName]= useState("");

const handleChange =(e)=>{
    setName(e.target.value)
    console.log(e.target.value);
}


    

    return (

       <>
       
        <h1> Counter App </h1>

<input id="name" type="text" className="name" value={name} onChange={handleChange} />




       </>



    )

}
export default Home

