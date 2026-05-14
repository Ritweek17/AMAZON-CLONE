import Navbar from '../components/Navbar'

import Hero from '../components/Hero'

import ProductCard from '../components/ProductCard'

import Footer from '../components/Footer'

import products from '../data/products'

import {
  useSearch,
} from '../context/SearchContext'

function Home() {

  const { search } =
    useSearch()

  const filteredProducts =
    products.filter((item) =>
      item.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )

  return (

    <div className='bg-[#e3e6e6] min-h-screen'>

      <Navbar />

      <Hero />

      <div className='max-w-[1500px] mx-auto px-4 -mt-36 relative z-10 space-y-10'>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>

          <div className='bg-white p-5 shadow-md'>

            <h2 className='text-4xl font-bold mb-5 leading-tight'>

              Gaming Accessories

            </h2>

            <div className='grid grid-cols-2 gap-3'>

              {products
                .filter(
                  (item) =>
                    item.category ===
                    'Gaming'
                )
                .slice(0, 4)
                .map((item) => (

                  <div key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                      className='h-[140px] w-full object-cover'
                    />

                    <p className='text-sm mt-2'>
                      {item.name}
                    </p>

                  </div>

                ))}

            </div>

          </div>

          <div className='bg-white p-5 shadow-md'>

            <h2 className='text-4xl font-bold mb-5 leading-tight'>

              Audio Collection

            </h2>

            <div className='grid grid-cols-2 gap-3'>

              {products
                .filter(
                  (item) =>
                    item.category ===
                    'Audio'
                )
                .slice(0, 4)
                .map((item) => (

                  <div key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                      className='h-[140px] w-full object-cover'
                    />

                    <p className='text-sm mt-2'>
                      {item.name}
                    </p>

                  </div>

                ))}

            </div>

          </div>

          <div className='bg-white p-5 shadow-md'>

            <h2 className='text-4xl font-bold mb-5 leading-tight'>

              Fashion Trends

            </h2>

            <div className='grid grid-cols-2 gap-3'>

              {products
                .filter(
                  (item) =>
                    item.category ===
                    'Fashion'
                )
                .slice(0, 4)
                .map((item) => (

                  <div key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                      className='h-[140px] w-full object-cover'
                    />

                    <p className='text-sm mt-2'>
                      {item.name}
                    </p>

                  </div>

                ))}

            </div>

          </div>

          <div className='bg-white p-5 shadow-md flex flex-col justify-between'>

            <div>

              <h2 className='text-4xl font-bold mb-5 leading-tight'>

                Sign in for best experience

              </h2>

              <button className='w-full bg-yellow-400 hover:bg-yellow-500 py-3 font-semibold rounded-full duration-300'>

                Sign in securely

              </button>

            </div>

            <img
              src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop'
              alt='phone'
              className='mt-5 h-[250px] object-cover'
            />

          </div>

        </div>

        <div className='bg-white p-6 shadow-md'>

          <h2 className='text-4xl font-bold mb-6'>

            Search Results

          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5'>

            {filteredProducts.length >
            0 ? (

              filteredProducts.map(
                (product) => (

                  <ProductCard
                    key={product.id}
                    product={product}
                  />

                )
              )

            ) : (

              <div className='col-span-full text-center py-20'>

                <h2 className='text-4xl font-bold text-gray-500'>

                  No Products Found 😢

                </h2>

              </div>

            )}

          </div>

        </div>

      </div>

      <Footer />

    </div>

  )

}

export default Home