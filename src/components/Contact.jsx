import React from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
                Contact{' '}
                <span className='underline underline-offset-4 decoration-1 font-light'>
                    With Us
                </span>
            </h1>
            <p className='text-gray-500 max-w-80 text-center mb-12 mx-auto'>
                Ready to Make a Move? Let's Build Your Future Together
            </p>

            <form>
                <div className='flex flex-col md:flex-row gap-4'>
                    <input
                        type='text'
                        placeholder='Your Name'
                        className='w-full md:w-1/2 p-3 border border-gray-300 rounded-md'
                    />
                    <input
                        type='email'
                        placeholder='Your Email'
                        className='w-full md:w-1/2 p-3 border border-gray-300 rounded-md'
                    />
                </div>
                <textarea
                    placeholder='Your Message'
                    className='w-full mt-4 p-3 border border-gray-300 rounded-md'
                ></textarea>
                <button
                    type='submit'
                    className='bg-blue-500 text-white py-2 px-4 rounded-md mt-4'
                >
                    Submit
                </button>
            </form>

        </motion.div>
    )
}

export default Contact