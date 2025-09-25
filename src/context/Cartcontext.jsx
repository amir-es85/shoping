import React, { createContext, useState,useContext } from 'react'
const Cartprovider = createContext()
export function Cartcontext({ children }) {
    const [cart, setCart] = useState([]);

  return (
 <Cartprovider.Provider value={{cart , setCart}}>
    {children}
 </Cartprovider.Provider>
  )
}
export function useCart(){
    return useContext(Cartprovider)
}