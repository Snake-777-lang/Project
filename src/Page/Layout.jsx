import React from 'react'
import Menu from './../Components/Header/Header.jsx';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <div>
        <Menu />
        
        <Outlet />  
    </div>
  )
}

export default Layout