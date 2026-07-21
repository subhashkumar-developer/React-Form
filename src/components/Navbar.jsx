import React from "react";

const Navbar=()=>{

    return(
        <div>
            <nav className="bg-pink-400 flex py-5 px-10 items-center justify-between">
            <h2 className="text-2xl ">My website</h2>
            <div className="flex gap-10 items-center">
                <h4 className="text-xl">About</h4>
                <h4 className="text-xl">Contact</h4>
                <h4 className="text-xl">Services</h4>
                <h4 className="text-xl">Your account</h4>
            </div>
            </nav>
        </div>
    )




}

export default Navbar;