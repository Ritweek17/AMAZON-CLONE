import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'

import {
  useCart,
} from '../context/CartContext'

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart()

  const totalPrice = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  )

  return (
    <div className='bg-[#eaeded] min-h-screen'>

      <Navbar />

      <div className='max-w-7xl mx-auto p-6'>

        <h1 className='text-4xl font-bold mb-8'>
          Shopping Cart
        </h1>

        {cart.length === 0 ? (

          <div className='bg-white p-10 rounded-2xl shadow-lg text-center'>

            <h2 className='text-3xl font-bold text-gray-700'>
              Your Cart is Empty 😢
            </h2>

            <p className='mt-4 text-gray-500 text-lg'>
              Add some amazing products to your cart.
            </p>

            <Link to='/'>

              <button className='mt-8 bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-xl font-bold text-xl duration-300 shadow-lg'>

                Continue Shopping

              </button>

            </Link>

          </div>

        ) : (

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

            <div className='lg:col-span-2 space-y-6'>

              {cart.map((item) => (

                <div
                  key={item.id}
                  className='bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6'
                >

                  <div className='w-full md:w-[250px] h-[220px] overflow-hidden rounded-xl bg-gray-100'>

                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-full h-full object-cover'
                      referrerPolicy='no-referrer'
                    />

                  </div>

                  <div className='flex-1 flex flex-col justify-between'>

                    <div>

                      <h2 className='text-3xl font-bold text-gray-800'>

                        {item.name}

                      </h2>

                      <div className='flex items-center gap-1 mt-3 text-yellow-500 text-lg'>

                        {'⭐'.repeat(item.rating)}

                      </div>

                      <p className='text-3xl font-bold mt-5'>

                        ₹{item.price}

                      </p>

                      <p className='text-green-700 mt-3 font-semibold'>

                        In Stock

                      </p>

                    </div>

                    <div className='flex items-center gap-4 mt-6 flex-wrap'>

                      <button
                        onClick={() =>
                          decreaseQty(item.id)
                        }
                        className='bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-2xl font-bold duration-300'
                      >

                        -

                      </button>

                      <span className='text-2xl font-bold'>

                        {item.quantity}

                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item.id)
                        }
                        className='bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-2xl font-bold duration-300'
                      >

                        +

                      </button>

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className='ml-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold text-lg duration-300 shadow-md'
                      >

                        Remove

                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <div className='bg-white rounded-2xl shadow-lg p-8 h-fit sticky top-28'>

              <h2 className='text-3xl font-bold mb-6'>
                Order Summary
              </h2>

              <div className='space-y-4 text-lg'>

                <div className='flex justify-between'>

                  <span>
                    Items
                  </span>

                  <span>
                    {cart.length}
                  </span>

                </div>

                <div className='flex justify-between'>

                  <span>
                    Delivery
                  </span>

                  <span className='text-green-600 font-bold'>
                    FREE
                  </span>

                </div>

                <hr />

                <div className='flex justify-between text-3xl font-bold'>

                  <span>
                    Total
                  </span>

                  <span>
                    ₹{totalPrice}
                  </span>

                </div>

              </div>

              <Link to='/checkout'>

                <button className='w-full mt-8 bg-yellow-400 hover:bg-yellow-500 py-4 rounded-xl font-bold text-xl duration-300 shadow-lg'>

                  Proceed to Buy

                </button>

              </Link>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}

export default Cart