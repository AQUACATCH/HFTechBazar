import React from 'react'
import { Link } from 'react-router'
import * as FaIcons from 'react-icons/fa6'

export const CategoryCard = ({ category }) => {
  const Icon = FaIcons[category.icon]

  return (
    <Link
      to="/products"
      className="flex flex-col items-center gap-3 p-4 rounded-lg border border-slate-800 bg-slate-900 hover:border-sky-500 transition-colors"
    >
      <div className='flex gap-2'>
        {Icon && <Icon className="size-6 text-sky-400" />}
      <span className="font-medium">{category.name}</span>
      </div>
      <p className='font-sm'>{category.description}</p>
    </Link>
  )
}
