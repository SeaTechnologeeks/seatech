import React from 'react'
import NavBar from "../Components/NavBar"
import Banner from "../Components/Banner"
import Services from "../Components/Services"



const Homepage = () => {
  return (
    <div className='w-full h-[100vh]'>
      <NavBar/>
      <Banner/>
      <Services/>
    </div>
  )
}

export default Homepage