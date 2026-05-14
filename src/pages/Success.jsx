import { Link } from 'react-router-dom'

function Success() {

  return (
    <div className='bg-[#eaeded] min-h-screen flex items-center justify-center p-6'>

      <div className='bg-white rounded-3xl shadow-2xl p-12 text-center max-w-2xl w-full'>

        <div className='text-8xl mb-6'>
          ✅
        </div>

        <h1 className='text-5xl font-bold text-green-600'>
          Order Placed Successfully
        </h1>

        <p className='mt-6 text-xl text-gray-600 leading-9'>

          Thank you for shopping with Amazon Clone.
          Your order will be delivered soon 🚚

        </p>

        <Link to='/'>

          <button className='mt-10 bg-yellow-400 hover:bg-yellow-500 px-10 py-4 rounded-xl text-2xl font-bold duration-300 shadow-lg'>

            Continue Shopping

          </button>

        </Link>

      </div>

    </div>
  )
}

export default Success