import { JSX } from 'react'
import logo from './assets/icon.png'

export const Header = ():JSX.Element => {
  return (
    <header className="bg-white h-[55px] flex items-center justify-between w-full px-4 fixed top-0 z-50 shadow-sm">
      <img src={logo} alt="Metronomia logo" />
      <h1 className="text-[#007366] uppercase">Table generator</h1>
    </header>
  ) 
}