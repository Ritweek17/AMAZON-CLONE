import { useParams } from 'react-router-dom'

import Navbar from '../components/Navbar'

import ProductCard from '../components/ProductCard'

import products from '../data/products'

function Category() {

  const { name } = useParams()

  const filteredProducts = products.filter(
    (item) => item.category === name
  )

  return (
    <div className='bg-[#eaeded] min-h-screen'>

      <Navbar />

      <div className='max-w-7xl mx-auto p-6'>

        <h1 className='text-5xl font-bold mb-10'>

          {name}

        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      </div>

    </div>
  )
}

export default Category