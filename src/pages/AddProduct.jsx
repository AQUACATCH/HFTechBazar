import React from 'react'
import { useForm } from "react-hook-form"
import { useContext, useEffect, useState } from 'react'
import { CategoryContext } from '../Context/CategoryContext'
import { ConditionsContext } from '../Context/ConditionsContext'
import { UserContext } from '../Context/UserContext'
import { useNavigate } from 'react-router'
import { FiChevronDown, FiAlertCircle, FiPlusCircle, FiTag, FiGrid, FiStar, FiFileText, FiMinusCircle } from 'react-icons/fi'
import { addProduct } from '../api'
import { Notification } from '../components/Notification'

const labelClass = 'flex items-center gap-2 text-sm font-medium text-slate-300'
const fieldClass = (hasError) =>
  `w-full px-3 py-2.5 rounded-lg bg-slate-950 border outline-none transition-colors placeholder:text-slate-600 ${hasError
    ? 'border-red-500/70 focus:border-red-400'
    : 'border-slate-700 hover:border-slate-600 focus:border-sky-500'
  }`

const ErrorMsg = ({ children }) => (
  <p className="flex items-center gap-1.5 text-xs text-red-400">
    <FiAlertCircle className="shrink-0" />
    {children}
  </p>
)

export const AddProduct = () => {
  // A React Compiler memoizálja a JSX-et, így a register() nem fut le újra reset() után,
  // és a react-hook-form "elfelejti" a mezőket -> üres adat megy fel. Ezért itt kikapcsoljuk.
  'use no memo'
  const { Categories } = useContext(CategoryContext)
  const { Conditions } = useContext(ConditionsContext)
  const { user, isLoggedIn} = useContext(UserContext)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoggedIn) navigate('/')
  }, [isLoggedIn, navigate])



  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const [notification, setNotification] = useState(null)

  const AddNewProduct = async (data) => {
    const newProduct={...data, uid: user.uid, images: [] }
    try {
      await addProduct(newProduct)
      reset()
      setNotification((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'success', message: 'Sikeres feltöltés! A hirdetésed megjelent.' }))
    } catch (error) {
      console.log(error)
      setNotification((prev) => ({ id: (prev?.id ?? 0) + 1, type: 'error', message: 'Hiba történt a feltöltés közben. Próbáld újra!' }))
    }

  }


  return (
    <div className="max-w-2xl mx-auto">
      {notification && (
        <Notification
          key={notification.id}
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Hirdetés <span className="text-sky-400">Feladás</span></h1>
      </div>

      <form
        onSubmit={handleSubmit(AddNewProduct)}
        className="p-6 sm:p-8 rounded-xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/20 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className={labelClass}>
            <FiTag className="text-sky-400" /> Termék neve <span className="text-sky-400">*</span>
          </label>
          <input
            id="title"
            placeholder="pl. iPhone 13 Pro 128GB"
            className={fieldClass(errors.title)}
            {...register('title', { required: true })}
          />
          {errors.title && <ErrorMsg>Termék neve kötelező!</ErrorMsg>}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="category" className={labelClass}>
              <FiGrid className="text-sky-400" /> Kategória <span className="text-sky-400">*</span>
            </label>
            <div className="relative">
              <select
                id="category"
                className={fieldClass(errors.category) + ' appearance-none pr-10 capitalize cursor-pointer'}
                {...register('category', {required: true})}
              >
                <option value="">Válasz...</option>
                {Categories && Categories.map((categ) => 
                <option key={categ.id} value={categ.id} className='capitalize bg-slate-900'>{categ.name}</option>
                )}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
            {errors.category && <ErrorMsg>Termék kategoriája kötelező!</ErrorMsg>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="condition" className={labelClass}>
              <FiStar className="text-sky-400" /> Állapot <span className="text-sky-400">*</span>
            </label>
            <div className="relative">
              <select
                id="condition"
                className={fieldClass(errors.condition) + ' appearance-none pr-10 capitalize cursor-pointer'}
                {...register('condition', {required: true})}
              >
                <option value="">Válasz...</option>
                {Conditions && Conditions.map((cond) => 
                <option key={cond.id} value={cond.id} className='capitalize bg-slate-900'>{cond.name}</option>
                )}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
            {errors.condition && <ErrorMsg>Termék állapota kötelező!</ErrorMsg>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="price" className={labelClass}>
            <span className="text-sky-400 font-bold leading-none">Ft</span> Ár <span className="text-sky-400">*</span>
          </label>
          <div className="relative">
            <input
              id="price"
              placeholder="0"
              className={fieldClass(errors.title) + ' pr-12'}
              {...register('price', { required: true, valueAsNumber: true,})}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 pointer-events-none">Ft</span>
          </div>
          {errors.price && <ErrorMsg>Termék ára kötelező!</ErrorMsg>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="desc" className={labelClass}>
            <FiFileText className="text-sky-400" /> Leírás <span className="text-xs font-normal text-slate-500">(opcionális)</span>
          </label>
          <textarea
            id="desc"
            placeholder="Írd le röviden a termék állapotát, tartozékait..."
            className={fieldClass(false)}
            {...register('desc')}
          />
        </div>
        <div>
          <label htmlFor="desc" className={labelClass}>
            <FiFileText className="text-sky-400" /> Termék képek <span className="text-xs font-normal text-slate-500">(opcionális)</span>
          </label>
          <div className='w-full px-3 py-2.5 rounded-lg bg-slate-950 border border-dashed outline-none transition-colors placeholder:text-slate-600'></div>
        </div>


        {/*(<input {...register('lastName', { required: true })} />
        {errors.lastName && <p>Last name is required.</p>}
        <input {...register('age', { pattern: /\d+/ })} />
        {errors.age && <p>Please enter a number for age.</p>})*/}

        <div className="h-px bg-slate-800" />

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-slate-500"><span className="text-sky-400">*</span> kötelező mezők</p>
          <div className='flex gap-1'>
            <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400 active:scale-[0.98] transition cursor-pointer"
          >
            <FiPlusCircle /> Hirdetés feladása
          </button>
          <button
            onClick={()=> reset}
            type="reset"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-red-500 text-slate-950 font-semibold hover:bg-red-400 active:scale-[0.98] transition cursor-pointer"
          >
            <FiMinusCircle /> Hirdetés tőrlése
          </button>
          </div>
        </div>
      </form>
    </div>
  )
}
