import React from 'react'
import { Header_holder,Header_holder_wrapper } from './HeaderStyle'
import { IoMdContact } from "react-icons/io";

const Header = () => {
  return (
  
       <Header_holder >
        <Header_holder_wrapper>
           <div className='holder'>
               <h1>Bobus<span>Wears</span></h1>
           </div>
             <ul>
              <li>Home</li>
              <li>About</li>
              <li>Help</li>
              <li>Pricing</li>
              <li>Contact</li>
              
             </ul>
             <div className='contact'>
             <IoMdContact  style={{ width: '50px', height: '50px' }}/>
             </div>
        </Header_holder_wrapper>
        </Header_holder> 
  )
}

export default Header
