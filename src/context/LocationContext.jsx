import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

const LocationContext =
  createContext()

export const LocationProvider = ({
  children,
}) => {

  const [location, setLocation] =
    useState('Noida')

  useEffect(() => {

    const savedLocation =
      localStorage.getItem(
        'amazon-location'
      )

    if (savedLocation) {

      setLocation(savedLocation)

    }

  }, [])

  const updateLocation = (
    newLocation
  ) => {

    setLocation(newLocation)

    localStorage.setItem(
      'amazon-location',
      newLocation
    )

  }

  return (

    <LocationContext.Provider
      value={{
        location,
        updateLocation,
      }}
    >

      {children}

    </LocationContext.Provider>

  )

}

export const useLocation = () =>
  useContext(LocationContext)