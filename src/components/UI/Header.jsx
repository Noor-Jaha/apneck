import React, { useState } from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import { Link, NavLink } from 'react-router'

const Header = () => {
  const [show, setShow ] = useState();

  const handleButtonToggle =() => {
   return setShow(!show);
  }


  return (
   <header>
    <div className='container'>
      <div className='grid navbar-grid'>
        <div className='logo'>
          <NavLink  className='Logo'>
           <h1>worldAtlas</h1>
          </NavLink>
        </div>
        <nav className={show ? 'menu-mobile' : 'menu-web'}>
          <ul>
            <li><NavLink style={{textDecoration: 'none'}} to='/'>home</NavLink>
            </li>
            <li><NavLink  style={{textDecoration: 'none'}} to='/about'>about</NavLink>
            </li>
            <li><NavLink style={{textDecoration: 'none'}} to='/country'>country</NavLink>
            </li>
            <li><NavLink style={{textDecoration: 'none'}} to='/contact'>contact</NavLink>
            </li>
          </ul>
        </nav>

        <div className='ham-menu'>
          <button onClick={handleButtonToggle}>
            <GiHamburgerMenu/>
          </button>
        </div>
      </div>
    </div>
   </header>
  )
}

export default Header
