import React from 'react'
import {Link} from "react-router";

 const Navbar: React.FC = () => {
     return (
         <section>
             <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                 <Link to={"/"} >
                     <p className="text-2xl font-bold text-gradient">RESUMAI</p>
                 </Link>
                 <Link to="" className="primary-button w-fit">
                     Upload Resume
                 </Link>
             </nav>
         </section>
     )
 }

 export default Navbar