import { useState } from 'react'

import { Link } from 'react-router-dom'

import {
  FaTimes,
  FaChevronRight,
  FaUserCircle,
} from 'react-icons/fa'

function Sliderbar() {

  const [open, setOpen] = useState(false)

  return (
    <>

      <div
        onClick={() => setOpen(true)}
        className='flex items-center gap-2 font-bold cursor-pointer hover:border border-white px-3 py-2 rounded-md whitespace-nowrap text-white duration-300'
      >

        <span className='text-3xl'>
          ☰
        </span>

        <span className='text-xl'>
          All
        </span>

      </div>

      {open && (

        <div className='fixed inset-0 z-[999]'>

          <div
            className='absolute inset-0 bg-black/80 backdrop-blur-sm'
            onClick={() => setOpen(false)}
          />

          <div className='relative w-[380px] h-screen bg-white overflow-y-auto animate-slideLeft shadow-2xl'>

            <div className='bg-[#131921] text-white flex items-center justify-between px-6 py-5 sticky top-0 z-20 shadow-lg'>

              <div className='flex items-center gap-4'>

                <FaUserCircle className='text-5xl text-yellow-400' />

                <div>

                  <h2 className='text-3xl font-bold'>
                    Hello, sign in
                  </h2>

                  <p className='text-gray-300 text-sm'>
                    Account & Lists
                  </p>

                </div>

              </div>

              <button
                onClick={() => setOpen(false)}
                className='text-4xl hover:text-red-400 duration-300'
              >

                <FaTimes />

              </button>

            </div>

            <div className='py-4'>

              <div className='px-6 py-5 border-b'>

                <h2 className='text-2xl font-bold mb-5 text-gray-800'>
                  Trending
                </h2>

                <div className='space-y-5 text-lg text-gray-700'>

                  <Link to='/deals'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Bestsellers
                    </p>

                  </Link>

                  <Link to='/deals'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      New Releases
                    </p>

                  </Link>

                  <Link to='/deals'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Movers & Shakers
                    </p>

                  </Link>

                </div>

              </div>

              <div className='px-6 py-5 border-b'>

                <h2 className='text-2xl font-bold mb-5 text-gray-800'>
                  Digital Content
                </h2>

                <div className='space-y-5 text-lg text-gray-700'>

                  <div className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'>

                    <p>Echo & Alexa</p>

                    <FaChevronRight />

                  </div>

                  <div className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'>

                    <p>Fire TV</p>

                    <FaChevronRight />

                  </div>

                  <div className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'>

                    <p>Kindle E-Readers</p>

                    <FaChevronRight />

                  </div>

                  <div className='flex items-center justify-between cursor-pointer hover:text-orange-500 duration-300'>

                    <p>Prime Video</p>

                    <FaChevronRight />

                  </div>

                </div>

              </div>

              <div className='px-6 py-5 border-b'>

                <h2 className='text-2xl font-bold mb-5 text-gray-800'>
                  Shop by Category
                </h2>

                <div className='space-y-5 text-lg text-gray-700'>

                  <Link to='/category/Mobiles'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Mobiles
                    </p>

                  </Link>

                  <Link to='/category/Fashion'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Fashion
                    </p>

                  </Link>

                  <Link to='/category/Gaming'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Gaming
                    </p>

                  </Link>

                  <Link to='/category/Audio'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Audio
                    </p>

                  </Link>

                  <Link to='/category/Electronics'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Electronics
                    </p>

                  </Link>

                </div>

              </div>

              <div className='px-6 py-5'>

                <h2 className='text-2xl font-bold mb-5 text-gray-800'>
                  Help & Settings
                </h2>

                <div className='space-y-5 text-lg text-gray-700'>

                  <Link to='/login'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Your Account
                    </p>

                  </Link>

                  <Link to='/support'>

                    <p
                      onClick={() => setOpen(false)}
                      className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'
                    >
                      Customer Service
                    </p>

                  </Link>

                  <p className='cursor-pointer hover:text-orange-500 hover:translate-x-1 duration-300'>
                    Sign Out
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </>
  )
}

export default Sliderbar