import React from 'react';
import { Outlet } from 'react-router';
import Header from '../header/Header';
import Footer from '../footer/Footer';
import Sidebar from '../sidebar/Sidebar';
import './Sidebar.css'
const Root = () => {
      return (
            <div>
                  <Header />
                  <div className='root-main'>
                        <div>
                              <Sidebar />
                        </div>
                        <Outlet />
                  </div>
                  <Footer />
            </div>
      );
};

export default Root;