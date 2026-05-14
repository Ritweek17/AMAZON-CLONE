import {
  FaShoppingCart,
  FaSearch,
  FaMapMarkerAlt,
} from 'react-icons/fa'

import {
  IoMdArrowDropdown,
} from 'react-icons/io'

import {
  useState,
} from 'react'

import { Link } from 'react-router-dom'

import {
  useCart,
} from '../context/CartContext'

import {
  useSearch,
} from '../context/SearchContext'

import {
  useLocation,
} from '../context/LocationContext'

import {
  useLanguage,
} from '../context/LanguageContext'

import Sliderbar from './Sliderbar'

function Navbar() {

  const { cart } = useCart()

  const {
    search,
    setSearch,
  } = useSearch()

  const {
    location,
    updateLocation,
  } = useLocation()

  const {
    language,
    changeLanguage,
    text,
  } = useLanguage()

  const [showPopup, setShowPopup] =
    useState(false)

  const [newLocation, setNewLocation] =
    useState('')

  const [showLanguage, setShowLanguage] =
    useState(false)

  const handleLocationSave = () => {

    if (newLocation.trim()) {

      updateLocation(newLocation)

      setShowPopup(false)

      setNewLocation('')

    }

  }

  return (

    <div className='sticky top-0 z-50 shadow-lg'>

      <div className='bg-[#131921] text-white flex items-center px-5 py-3 gap-5'>

        <Link to='/'>

          <img
            src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
            alt='amazon'
            className='w-[130px] h-[40px] object-contain invert brightness-0'
          />

        </Link>

        <div
          onClick={() =>
            setShowPopup(true)
          }
          className='hidden md:flex items-center gap-2 hover:border border-white px-2 py-1 cursor-pointer rounded-sm'
        >

          <FaMapMarkerAlt className='text-xl text-yellow-400' />

          <div className='leading-4'>

            <p className='text-xs text-gray-300'>

              {text.deliver}

            </p>

            <h2 className='font-bold text-sm uppercase'>

              {location}

            </h2>

          </div>

        </div>

        <div className='relative flex flex-1 max-w-[900px]'>

          <div className='flex flex-1 h-[46px] bg-white rounded-md overflow-hidden border-2 border-transparent focus-within:border-orange-400'>

            <select className='bg-gray-200 text-black px-3 text-sm outline-none'>

              <option>
                All
              </option>

              <option>
                {text.mobiles}
              </option>

              <option>
                {text.fashion}
              </option>

              <option>
                {text.gaming}
              </option>

              <option>
                {text.audio}
              </option>

            </select>

            <input
              type='text'
              placeholder={text.search}
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className='flex-1 px-4 text-black outline-none text-lg'
            />

            <button className='bg-[#febd69] hover:bg-[#f3a847] px-6 text-black text-2xl duration-300'>

              <FaSearch />

            </button>

          </div>

          {search.length > 0 && (

            <div className='absolute top-14 left-0 w-full bg-white shadow-2xl rounded-md overflow-hidden z-50'>

              {[
                'iPhone 15',
                'Samsung S24',
                'MacBook Pro',
                'Gaming Keyboard',
                'Sony Headphones',
                'Nike Air Max',
              ]
                .filter((item) =>
                  item
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )
                )
                .map((item) => (

                  <div
                    key={item}
                    onClick={() =>
                      setSearch(item)
                    }
                    className='px-4 py-3 hover:bg-gray-100 cursor-pointer text-black border-b'
                  >

                    {item}

                  </div>

                ))}

            </div>

          )}

        </div>

        <div className='relative hidden lg:block'>

          <div
            onClick={() =>
              setShowLanguage(
                !showLanguage
              )
            }
            className='flex items-center gap-1 hover:border border-white px-2 py-1 cursor-pointer rounded-sm'
          >

            <img
              src='https://flagcdn.com/w40/in.png'
              alt='india'
              className='w-5'
            />

            <span className='font-bold text-sm'>

              {language}

            </span>

            <IoMdArrowDropdown />

          </div>

          {showLanguage && (

            <div className='absolute top-12 left-0 bg-white text-black shadow-2xl rounded-md w-[140px] overflow-hidden z-50'>

              {[
                'EN',
                'HI',
                'FR',
                'ES',
              ].map((lang) => (

                <div
                  key={lang}
                  onClick={() => {

                    changeLanguage(
                      lang
                    )

                    setShowLanguage(
                      false
                    )

                  }}
                  className='px-4 py-3 hover:bg-gray-100 cursor-pointer text-sm font-medium'
                >

                  {lang}

                </div>

              ))}

            </div>

          )}

        </div>

        <Link to='/login'>

          <div className='hidden md:block hover:border border-white px-2 py-1 cursor-pointer leading-4 rounded-sm'>

            <p className='text-xs'>

              {text.signin}

            </p>

            <h2 className='font-bold text-sm'>

              {text.account}

            </h2>

          </div>

        </Link>

        <Link to='/orders'>

          <div className='hidden md:block hover:border border-white px-2 py-1 cursor-pointer leading-4 rounded-sm'>

            <p className='text-xs'>

              {text.returns}

            </p>

            <h2 className='font-bold text-sm'>

              {text.orders}

            </h2>

          </div>

        </Link>

        <Link
          to='/cart'
          className='relative flex items-end hover:border border-white px-2 py-1 rounded-sm'
        >

          <FaShoppingCart className='text-4xl' />

          <span className='absolute top-0 left-5 text-yellow-400 font-bold'>

            {cart.length}

          </span>

          <span className='font-bold text-sm'>

            {text.cart}

          </span>

        </Link>

      </div>

      <div className='bg-[#232f3e] text-white flex items-center gap-6 px-4 py-2 text-sm overflow-x-auto'>

        <Sliderbar />

        <Link to='/deals'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.deals}

          </p>

        </Link>

        <Link to='/category/Mobiles'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.mobiles}

          </p>

        </Link>

        <Link to='/category/Fashion'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.fashion}

          </p>

        </Link>

        <Link to='/category/Gaming'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.gaming}

          </p>

        </Link>

        <Link to='/category/Audio'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.audio}

          </p>

        </Link>

        <Link to='/prime'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.prime}

          </p>

        </Link>

        <Link to='/support'>

          <p className='hover:border border-white px-2 py-1 whitespace-nowrap rounded-sm'>

            {text.support}

          </p>

        </Link>

        <div className='ml-auto hidden lg:block'>

          <h2 className='text-5xl font-bold text-orange-400 whitespace-nowrap'>

            {text.sale}

          </h2>

        </div>

      </div>

      {showPopup && (

        <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-[999]'>

          <div className='bg-white p-8 rounded-lg w-[400px] shadow-2xl'>

            <h2 className='text-3xl font-bold mb-5 text-black'>

              {text.changeLocation}

            </h2>

            <input
              type='text'
              placeholder='Enter City'
              value={newLocation}
              onChange={(e) =>
                setNewLocation(
                  e.target.value
                )
              }
              className='w-full border p-4 rounded-md outline-none text-black'
            />

            <button
              onClick={
                handleLocationSave
              }
              className='w-full mt-5 bg-yellow-400 hover:bg-yellow-500 py-3 rounded-md font-bold text-lg duration-300'
            >

              {text.saveLocation}

            </button>

          </div>

        </div>

      )}

    </div>

  )

}

export default Navbar