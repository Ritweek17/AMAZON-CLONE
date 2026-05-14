import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import ProductCard from '../components/ProductCard'

import products from '../data/products'

function Deals() {

  const deals = [...products]
    .sort(() => Math.random() - 0.5)
    .slice(0, 8)

  return (
    <div>

      <Navbar
        search=''
        setSearch={() => {}}
      />

      <div className='p-6'>

        <h1 className='text-4xl font-bold mb-8'>
          Today's Deals
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>

          {deals.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      </div>

      <Footer />

    </div>
  )
}

export default Deals