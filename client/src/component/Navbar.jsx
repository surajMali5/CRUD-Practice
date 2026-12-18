import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full flex justify-around h-20 items-center bg-[#460073] text-white px-10'>
        <div className='w-[10%] flex items-center h-full'>
            <h1 className='font-bold text-white-900 cursor-pointer'>Logo</h1>

        </div>
        <div className='w-[50%]'>
            <ul className='w-full flex gap-6 list-none items-center h-full text-white-800 font-medium cursor-pointer'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

        </div>
      
    </div>
  )
}

export default Navbar
