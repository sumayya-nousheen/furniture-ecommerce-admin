import React from 'react'
import SideBar from './SideBar'
import { Outlet } from "react-router-dom";
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
    return (
        <section className='grid grid-cols-[15%_auto]  gap-5'>
            <SideBar />
            <div className='flex flex-col'>
                <Header />
                <main className='flex-1'>
                    <Outlet />
                </main>

                <Footer />
            </div>



        </section>
    )
}
