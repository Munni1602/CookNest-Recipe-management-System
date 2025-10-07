import React from 'react';
import Navbar from './Navbar';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './footer';
import SearchPanel from './SearchPanel';

export default function MainNavigation() {
  const location = useLocation();


  return (

    <>
   
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
