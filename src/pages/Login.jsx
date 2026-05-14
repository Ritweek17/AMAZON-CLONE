import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {

  return (
    <div>

      <Navbar
        search=''
        setSearch={() => {}}
      />

      <div className='flex justify-center items-center p-10'>

        <div className='bg-white p-10 rounded-2xl shadow-xl w-full max-w-md'>

          <h1 className='text-4xl font-bold mb-8'>
            Sign In
          </h1>

          <input
            type='email'
            placeholder='Enter Email'
            className='border w-full p-3 rounded-lg mb-5 outline-none'
          />

          <input
            type='password'
            placeholder='Enter Password'
            className='border w-full p-3 rounded-lg mb-5 outline-none'
          />

          <button className='bg-yellow-400 hover:bg-yellow-500 w-full py-3 rounded-lg font-bold text-lg'>
            Continue
          </button>

          <p className='mt-6 text-sm text-gray-600'>
            By continuing, you agree to Amazon Clone conditions of use.
          </p>

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Login