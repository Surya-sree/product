import React from 'react'
import{ useForm} from 'react-hook-form'

const AddProduct = () => {

    const{register,handleSubmit,reset} =useForm()

    const onSubmit = (data)=>{
        console.log(data)
        alert('Product Added!')
        reset()

    }


  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
        <form className='bg-white p-6 rounded-1g shadow-md w-96 space-y-4'
        onSubmit={handleSubmit(onSubmit)}>
        <h2 className='text -x1 font-semibold text-center'>Add products</h2>
    <input 
    placeholder='Enter product name'
    className='w-full border p-2 rounded'
    {...register("name")} 
    />

    <input 
    placeholder='Enter product price'
    className='w-full border p-2 rounded'
    {...register("price")} 
    /><input 
    placeholder='Enter product image'
    className='w-full border p-2 rounded'
    {...register("image")} 
    />

    <input 
    placeholder='Enter product image'
    className='w-full border p-2 rounded'
    {...register("image")} 
    />

    <textarea
    placeholder='Enter product description'
    className='w-full border p-2 rounded'
    {...register("description")} 
    />

    <button className='w-full bg-blue-950 
     hover:bg-blue-50 text-white py-2 rounded'>Add product</button>
    

        </form>



    </div>
  )
}

export default AddProduct