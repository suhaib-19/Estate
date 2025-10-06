import React from 'react'
import Navbar from './Navbar'
import { assets } from '../assets/assets'
import {motion} from 'framer-motion'

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{ backgroundImage: `url(${assets.header_img})` }} id='Header'>
    <Navbar />
    <motion.div 
    initial={{ opacity: 0, y: 100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.5 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}

    className='container mx-auto text-center text-white py-4 px-6 md:px-20 lg:px-32'>
        <h2 className='text-4xl sm:text-6xl md:text-6xl inline-block  font-semibold pt-20'>Explore homes that fit your dreams</h2>
        <div className='space-x-6 mt-16'>
            <a className='border border-white px-8 py-3 rounded-full' href="#Projects">Projects</a>
            <a className='bg-blue-500 px-8 py-3 rounded-full' href="#Contact">Contact Us</a>
        </div>
    </motion.div>
    </div>
  )
}

export default Header