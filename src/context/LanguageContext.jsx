import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const LanguageContext =
  createContext()

const translations = {

  EN: {

    deliver: 'Delivering to',

    search:
      'Search Amazon.in',

    signin:
      'Hello, sign in',

    account:
      'Account & Lists',

    returns:
      'Returns',

    orders:
      '& Orders',

    cart:
      'Cart',

    deals:
      "Today's Deals",

    mobiles:
      'Mobiles',

    fashion:
      'Fashion',

    gaming:
      'Gaming',

    audio:
      'Audio',

    prime:
      'Prime',

    support:
      'Customer Service',

    sale:
      'Great Summer Sale',

    changeLocation:
      'Change Location',

    saveLocation:
      'Save Location',

  },

  HI: {

    deliver: 'डिलीवर टू',

    search:
      'Amazon.in खोजें',

    signin:
      'नमस्ते, साइन इन',

    account:
      'अकाउंट और लिस्ट',

    returns:
      'रिटर्न',

    orders:
      'ऑर्डर्स',

    cart:
      'कार्ट',

    deals:
      'आज के ऑफर्स',

    mobiles:
      'मोबाइल',

    fashion:
      'फैशन',

    gaming:
      'गेमिंग',

    audio:
      'ऑडियो',

    prime:
      'प्राइम',

    support:
      'कस्टमर सर्विस',

    sale:
      'समर सेल',

    changeLocation:
      'लोकेशन बदलें',

    saveLocation:
      'सेव करें',

  },

  FR: {

    deliver:
      'Livraison à',

    search:
      'Rechercher Amazon',

    signin:
      'Bonjour, connectez-vous',

    account:
      'Compte & Listes',

    returns:
      'Retours',

    orders:
      'Commandes',

    cart:
      'Panier',

    deals:
      'Offres du Jour',

    mobiles:
      'Mobiles',

    fashion:
      'Mode',

    gaming:
      'Jeux',

    audio:
      'Audio',

    prime:
      'Prime',

    support:
      'Service Client',

    sale:
      'Grande Vente',

    changeLocation:
      'Changer la localisation',

    saveLocation:
      'Enregistrer',

  },

  ES: {

    deliver:
      'Entregar a',

    search:
      'Buscar Amazon',

    signin:
      'Hola, iniciar sesión',

    account:
      'Cuenta y Listas',

    returns:
      'Devoluciones',

    orders:
      'Pedidos',

    cart:
      'Carrito',

    deals:
      'Ofertas del Día',

    mobiles:
      'Móviles',

    fashion:
      'Moda',

    gaming:
      'Gaming',

    audio:
      'Audio',

    prime:
      'Prime',

    support:
      'Servicio al Cliente',

    sale:
      'Gran Oferta',

    changeLocation:
      'Cambiar ubicación',

    saveLocation:
      'Guardar',

  },

}

export const LanguageProvider = ({
  children,
}) => {

  const [language, setLanguage] =
    useState('EN')

  useEffect(() => {

    const savedLanguage =
      localStorage.getItem(
        'amazon-language'
      )

    if (savedLanguage) {

      setLanguage(savedLanguage)

    }

  }, [])

  const changeLanguage = (
    lang
  ) => {

    setLanguage(lang)

    localStorage.setItem(
      'amazon-language',
      lang
    )

  }

  return (

    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        text:
          translations[
            language
          ],
      }}
    >

      {children}

    </LanguageContext.Provider>

  )

}

export const useLanguage = () =>
  useContext(LanguageContext)