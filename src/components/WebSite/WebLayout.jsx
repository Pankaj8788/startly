import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const WebLayout = ({ children }) => {
    return (
        <div className="WebLayout">
            <div style={{ padding: '20%' }}>
                {/* <Outlet /> */}
                {/* <Dashboard /> */}
            </div>

        </div>
    )
}

export default WebLayout
