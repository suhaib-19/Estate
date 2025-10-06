import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden 'id='Footer'>
        <div className='container mx-auto flex flex-col md:flex-row justify-between items-center'>
            <div className='w-full md:w-1/3 mb-8 md:mb-0'>
                <img src={assets.logo_dark} alt="" />
                <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium inventore asperiores voluptates eius illo consequatur?</p>
                
            </div>
            <div className='w-full md:w-1/5 mb-10 md:mb-0'>
                <h3 className='text-white font-semibold mb-4'>Quick Links</h3>
                <ul className='text-gray-400 flex flex-col gap-2'>
                    <li className='mb-2'><a href="#Header">Home</a></li>
                    <li className='mb-2'><a href="#About">About</a></li>
                    <li className='mb-2'><a href="#Projects">Projects</a></li>
                    <li className='mb-2'><a href="#">Privacy Policy</a></li>
                </ul>
            </div>
            <div className='w-full md:w-1/3'>
                <h3 className='text-white font-semibold mb-4'>Contact Us</h3>
                <p className='text-gray-400 mb-2'>123 Main Street, City, Country</p>
                <p className='text-gray-400 mb-2'>Phone: +1 123-456-7890</p>
                <p className='text-gray-400'>Email: 8V4Wd@example.com</p>

            </div>
        </div>


        <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>
            Copyright 2025 Suhaib.tech| All Rights Reserved.
        </div>
    </div>
  )
}

export default Footer