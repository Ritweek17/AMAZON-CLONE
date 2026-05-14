import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

const CartContext =
  createContext()

export const CartProvider = ({
  children,
}) => {

  const [cart, setCart] =
    useState([])

  const [orders, setOrders] =
    useState([])

  useEffect(() => {

    const savedCart =
      localStorage.getItem(
        'amazon-cart'
      )

    const savedOrders =
      localStorage.getItem(
        'amazon-orders'
      )

    if (savedCart) {

      setCart(
        JSON.parse(savedCart)
      )

    }

    if (savedOrders) {

      setOrders(
        JSON.parse(savedOrders)
      )

    }

  }, [])

  useEffect(() => {

    localStorage.setItem(
      'amazon-cart',
      JSON.stringify(cart)
    )

  }, [cart])

  useEffect(() => {

    localStorage.setItem(
      'amazon-orders',
      JSON.stringify(orders)
    )

  }, [orders])

  const addToCart = (product) => {

    const exist = cart.find(
      (item) =>
        item.id === product.id
    )

    if (exist) {

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      )

    } else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ])

    }

  }

  const removeFromCart = (
    id
  ) => {

    setCart(
      cart.filter(
        (item) =>
          item.id !== id
      )
    )

  }

  const increaseQty = (
    id
  ) => {

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    )

  }

  const decreaseQty = (
    id
  ) => {

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    )

  }

  const placeOrder = () => {

    setOrders([
      ...orders,
      ...cart,
    ])

    setCart([])

  }

  return (

    <CartContext.Provider
      value={{
        cart,
        orders,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        placeOrder,
      }}
    >

      {children}

    </CartContext.Provider>

  )

}

export const useCart = () =>
  useContext(CartContext)

export default CartProvider