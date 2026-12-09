import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getCategories } from '../api'
import { useContext } from 'react'
import { CategoryContext } from '../Context/CategoryContext'

export const Products = () => {
    const {Categories, setCategories} = useContext(CategoryContext)


    return (
        <div className="flex flex-col gap-6">

            <h1 className="text-3xl font-bold">Termékek</h1>

            {/* Keresés */}
            <input
                type="search"
                placeholder="Keresés…"
                className="w-full sm:max-w-sm px-4 py-2 rounded-md bg-slate-900 border border-slate-700 text-sm placeholder:text-slate-500 outline-none focus:border-sky-500"
            />

            {/* Kategória szűrő */}
            <div className="flex flex-wrap gap-2">
                <button type="button" className="px-3 py-1.5 rounded-md text-sm bg-sky-500 text-slate-950 font-medium">
                    Összes
                </button>
                {Categories && Categories.map(c => (
                    <button key={c.id} type="button" className="px-3 py-1.5 rounded-md text-sm bg-slate-800 text-slate-300 hover:bg-slate-700">
                        {c.name}
                    </button>
                ))}
            </div>

        </div>
    )
}
