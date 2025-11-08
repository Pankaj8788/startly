// components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Dashboard/Navbar';
import Dashboard from './Dashboard/Dashboard';


const Layout = () => {
    return (
        <div style={{ display: 'flex' }}>
            {/* <Sidebar /> */}
            <div style={{ width: '100%' }}>
                <Navbar />
                <div style={{ padding: '20%', width:'100%' }}>
                    <Outlet />
                    {/* <Dashboard /> */}
                </div>
            </div>
        </div>
    );
};

export default Layout;
