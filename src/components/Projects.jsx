import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Projects = () => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(1);

    useEffect(() => {
        const updateCardsToShow = () => {
            if (window.innerWidth >= 1024) {
                setCardsToShow(projectsData.length);
            }
            else {
                setCardsToShow(1);
            };
        };
            updateCardsToShow();
            window.addEventListener('resize', updateCardsToShow);
            return () => {
                window.removeEventListener('resize', updateCardsToShow);
            };
        
    }, []);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
    };
    const handlePrev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
        );
    };

    return (
        <motion.div
        initial={{ opacity: 0, x: -200 }}
        transition={{ duration: 1}}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        
        className='container mx-auto py-4  px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
            <h1 className='text-2xl sm:text-4xl md:text-6xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 font-light under'>Completed</span></h1>
            <p className='text-gray-500 max-w-80 text-center mb-8 mx-auto'>Crafting exceptional homes, one project at a time</p>

            {/* silder button */}
            <div className='flex items-center justify-end  mb-8'>
                <button onClick={handlePrev} className='p-3 bg-gray-200 rounded mr-2' aria-label='previous project'>
                    <img src={assets.left_arrow} alt="previous" />
                </button>
                <button onClick={handleNext} className='p-3 bg-gray-200 rounded mr-2' aria-label='Next project'>
                    <img src={assets.right_arrow} alt="Next" />
                </button>
            </div>
            {/* project slider container */}

            <div className='w-full overflow-hidden'>
                <div className='flex gap-8 transition-transform duration-500 ease-in-out'
                    style={{ transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)` }}
                >
                    {projectsData.map((project, index) => (
                        <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
                            <img src={project.image} alt={project.title} className='w-full h-auto mb-14 ' />
                            <div className='absolute bottom-5 left-0 right-0 flex justify-center'>
                                <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                                    <h2 className='text-lg font-semibold text-gray-800'>{project.title}</h2>
                                    <p className='text-sm text-gray-500'>{project.price} <span>{project.location}</span></p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default Projects