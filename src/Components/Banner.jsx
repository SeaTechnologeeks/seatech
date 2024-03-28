import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion';
import hero from '/public/HeroWrapper.png';


const Banner = () => {
  return (
    <div className='w-full flex  justify-around items-center bg-arrow bg-contain'>
        <div className='w-full m-3 p-3'>
            <h1 className='text-6xl m-2 p-2'> Exceptional <span className='text-purple_lite m-1'><b>teams</b></span> <span className='text-purple m-1'>craft</span> <br/> <b>Exceptional <span className='text-purple_lite m-1'>Projects</span></b></h1>
            <p className='text-lg m-2 p-2 text'>We facilitate the formation and coordination of exceptional  <br/> software systems in a team of exceptional developers to <br/>simulate your vision.</p>

        </div>
        
        <motion.div className='w-full m-2 p-10'>
                    <Image src={hero} 
                    width={'100%'} 
                    alt='Exceptional Software Team' 
                    className='w-full' />
                </motion.div>
     

    </div>
  )
}

export default Banner