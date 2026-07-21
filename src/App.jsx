import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App =()=>{
    const [username, setUsername]= useState("")
    const submitHandler=(e)=>{
        e.preventDefault()
        console.log(username);
        setUsername('')
        
    }

    return(
        <>
        <Navbar/>
        <div className="bg-black min-h-screen flex items-start p-10 justify-center">
            <form onSubmit={submitHandler}>
                <input value={username} type="text" onChange={(e)=>setUsername(e.target.value)} className="bg-white text-black text-xl px-4 py-3 rounded m-5 " placeholder="Enter our name"/>
                <button className="bg-green-300 hover:bg-green-700 p-2 rounded  "> Submit here</button>
            </form>
        </div>
        <Footer/>
        </>
    )
}

export default App;
