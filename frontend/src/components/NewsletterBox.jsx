import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler = (event) => {
          event.preventDefault()
    }
  return (
    <div>
      <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & 20% off</p>
        <p className='text-gray-400 mt-3'>
              Enjoy exclusive discounts on our best collections. Shop now and save up to <span className="font-semibold text-black">20% off</span> on selected items — limited time only!
         </p>
          <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
            <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your Email' required/>
<button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>

          </form>
        
      </div>
    </div>
  )
}

export default NewsletterBox
