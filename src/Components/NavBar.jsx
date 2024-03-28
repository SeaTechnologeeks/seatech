import React, { useState } from 'react';
import { motion } from 'framer-motion';
import logo from '../../public/logo.svg';
import Link from 'next/link';
import Image from 'next/image';



const NavBar = ({ items }) => {
    const [open, setOpen] = useState(false);

    return (
        <nav className='w-full bg-primary rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-50  -px-1'>
            <div className='flex flex-row items-center font-medium   justify-between'>
            <Link href='/'>
                <motion.div className=' flex justify-between m-2'>
                    <Image src={logo} width={100} height={50} alt='logo' className='md:cursor-pointer h-20' />
                </motion.div>

                </Link>
                {/* Desktop..*/}
                <ul className='hidden md:flex    items-center justify-between gap-8  px-32'>
                 
                <li className="text-grey m-2 p-5 font-madimi hover:font-bold hover:text-redi hover:border-b-4 hover:border-blue-400 cursor-pointer"><Link href='/'>Home</Link></li>
                    <li className='text-grey m-2 p-5 font-madimi hover:font-bold hover:text-redi hover:border-b-4 hover:border-blue-400 cursor-pointer'><Link href={'/'}>About Us</Link></li>
                    <li className='text-grey m-2 p-5 font-madimi hover:font-bold hover:text-redi hover:border-b-4 hover:border-blue-400 cursor-pointer'><Link href={'/'}>Services</Link></li>
                    <li className='text-grey m-2 p-5 font-madimi hover:font-bold hover:text-redi hover:border-b-4 hover:border-blue-400 cursor-pointer'><Link href={'/'}>Hire Us</Link></li>
                    <div className='m-1 p-1 bg-gradient-to-br from-[#3A3B7B] to-[#061EF6] rounded-full border  border-blue-500  hover:from-slate-200 hover:to-slate-300 '>
                    <button className='m-2 p-2 text-white hover:text-black'>Contact Us</button>
                    </div>
       
                </ul>


                {/* Mobile Nav..*/}

                <ul className={'md:hidden bg-white absolute w-full h-full bottom-0 py-16 pr-24 duration-500'}>
                    <Link href='/'>
                        <motion.div className='-mt-10 ml flex justify-between'>
                            <Image src={logo} alt='logo' className='md:cursor-pointer h-10 z-50' />
                            <div className='text-3xl' onClick={(e) => setOpen(!open)}>
                              
                            </div>
                        </motion.div>
                    </Link>
                    
                </ul>
            </div>
        </nav>
    );
}

export default NavBar;
