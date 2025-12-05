import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { IoMdArrowRoundBack } from 'react-icons/io'
import { useSelector } from 'react-redux';

function Header({qty}) {
    const items = useSelector((state) => state.counter.items);
    const totalCount = Object.values(items).reduce((sum, value) => sum + value, 0);

  return (
    
    <>
    <div>
        <div className="grid grid-cols-[1fr_8fr_2fr] p-5">
             
              <div>
                 <IoMdArrowRoundBack className='text-4xl' />
              
              </div>
              <div>  <h1 className=' md:text-4xl font-bold'>UNI Resto cafe</h1></div>
              <div className='flex '>
                <h1 className='text-l'>My Orders</h1>
                <FaShoppingCart className='text-2xl ms-2' />
                {totalCount> 0 && <div className='bg-red-600 rounded-2xl h-5 text-center flex items-center'><h6 className='text-white p-1 text-center '>{totalCount} </h6></div>}
              </div>
        </div>
    </div>
    </>
  )
}

export default Header