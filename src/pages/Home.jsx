import React from 'react'
import { Link } from 'react-router'
import { CategoryCard } from '../components/CategoryCard'
import { useState } from 'react'
import { useEffect } from 'react'
import { getCategories } from '../api'
import { useContext } from 'react'
import { CategoryContext } from '../Context/CategoryContext'

export const Home = () => {
  const {Categories, setCategories} = useContext(CategoryContext)
  console.log(Categories);
  
  
  
  
    return (
    <div className="flex flex-col gap-12">

      {/* Hero */}
      <section className="py-10 flex flex-col gap-4">
        <h1 className="text-4xl font-bold">
          Üdv a <span className="text-sky-400">TechBazar</span>-ban!
        </h1>
        <p className="text-slate-400 max-w-xl">
          Processzorok, videokártyák, laptopok és perifériák egy helyen.
        </p>
        <Link to="/products" className="w-fit px-5 py-2.5 rounded-md bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400">
          Termékek böngészése
        </Link>
      </section>

      {/* Kategóriák */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Kategóriák</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Categories && Categories.map(c => <CategoryCard key={c.id} category={c} />)}
        </div>
      </section>

    </div>
  )
}
