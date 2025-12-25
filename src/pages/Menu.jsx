import React from 'react'
import Footer from '../components/Home/Footer'
import MenuCard from '../components/Home/MenuCard'
import MenuItems from '../components/Menu/MenuItems'

const Menu = () => {
  return (
    <div className='page'>
      <MenuCard />
      <MenuItems />
      <Footer />
    </div>
  )
}

export default Menu