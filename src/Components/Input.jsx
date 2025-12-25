import React from 'react'
import { Search } from 'react-feather';
const Input = ({changeHandler,handleChange}) => {
  return (
    <div className='flex justify-center space-x-3'>
        <input type='text' placeholder='Enter city,Country'className='w-xl p-4 bg-gray-100 placeholder-gray-500 rounded-full' onChange={changeHandler}/>
        <button className='bg-violet-800 p-4 rounded-full cursor-pointer hover:bg-violet-700' onClick={handleChange}><Search size={25} color='white' /></button>

    </div>
  )
}

export default Input
