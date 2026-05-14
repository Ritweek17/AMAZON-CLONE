import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

import {
  useCart,
} from '../context/CartContext'

function Checkout() {

  const navigate = useNavigate()

  const {
    cart,
    placeOrder,
  } = useCart()

  const totalPrice = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  )

  const handlePayment = () => {

    placeOrder()

    setTimeout(() => {

      navigate('/orders')

    }, 1500)

  }

  return (
    <div className='bg-[#eaeded] min-h-screen'>

      <Navbar />

      <div className='max-w-7xl mx-auto p-6'>

        <h1 className='text-5xl font-bold mb-10'>
          Checkout
        </h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

          <div className='lg:col-span-2 bg-white rounded-3xl shadow-lg p-8'>

            <h2 className='text-3xl font-bold mb-8'>
              Delivery Address
            </h2>

            <div className='space-y-5'>

              <input
                type='text'
                placeholder='Full Name'
                className='w-full border p-4 rounded-xl outline-none'
              />

              <input
                type='text'
                placeholder='Mobile Number'
                className='w-full border p-4 rounded-xl outline-none'
              />

              <input
                type='text'
                placeholder='Address'
                className='w-full border p-4 rounded-xl outline-none'
              />

              <input
                type='text'
                placeholder='City'
                className='w-full border p-4 rounded-xl outline-none'
              />

              <input
                type='text'
                placeholder='Pincode'
                className='w-full border p-4 rounded-xl outline-none'
              />

            </div>

            <h2 className='text-3xl font-bold mt-12 mb-8'>
              Payment Method
            </h2>

            <div className='space-y-5'>

              <div className='border p-5 rounded-xl flex items-center gap-4 cursor-pointer hover:border-yellow-400'>

                <input type='radio' name='payment' />

                <p className='text-xl'>
                  UPI
                </p>

              </div>

              <div className='border p-5 rounded-xl flex items-center gap-4 cursor-pointer hover:border-yellow-400'>

                <input type='radio' name='payment' />

                <p className='text-xl'>
                  Credit / Debit Card
                </p>

              </div>

              <div className='border p-5 rounded-xl flex items-center gap-4 cursor-pointer hover:border-yellow-400'>

                <input type='radio' name='payment' />

                <p className='text-xl'>
                  Cash on Delivery
                </p>

              </div>

            </div>

          </div>

          <div className='bg-white rounded-3xl shadow-lg p-8 h-fit sticky top-28'>

            <h2 className='text-3xl font-bold mb-8'>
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

            <button
              onClick={handlePayment}
              className='w-full mt-8 bg-yellow-400 hover:bg-yellow-500 py-4 rounded-xl font-bold text-2xl duration-300 shadow-lg'
            >

              Place Order

            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Checkout