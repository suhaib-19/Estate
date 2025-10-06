import React from 'react'
import { testimonialsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <motion.div
    initial={{ opacity: 0, x: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    
    className='container mx-auto py-10 lg:px-32 w-full overflow-hidden' id='Testimonials'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Customer{' '}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          Testimonials
        </span>
      </h1>
      <p className='text-gray-500 max-w-80 text-center mb-12 mx-auto'>
        Real Stories from Those Who Found Home With Us
      </p>

      <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className='max-w-[340px] shadow-lg rounded-xl px-8 py-12 text-center bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300'
          >
            <img
              src={item.image}
              alt={item.alt || item.name}
              className='w-20 h-20 rounded-full mx-auto mb-4 object-cover'
            />
            <h2 className='text-2xl font-semibold text-gray-800'>{item.name}</h2>
            <p className='text-gray-500'>{item.title}</p>
            <div className='flex justify-center gap-1 text-yellow-500 mb-4'>
              {Array.from({ length: item.rating }, (_, i) => (
                <span key={i}>&#9733;</span>
              ))}
            </div>
            <p className='text-gray-600 mt-4'>{item.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials
