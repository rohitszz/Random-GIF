import React from 'react'
import Random from "./components3/Random"
import Tag from "./components3/Tag"

const App3 = () => {
  return (

    <div className='w-full h-screen flex flex-col background relative'>
    <h1 className='absolute bg-[#f1f0f0] rounded-2xl w-[90rem] text-center mt-10
      ml-[2.5rem] text-3xl font-bold h-[4.2rem] flex items-center justify-center'>RANDOM GIFS</h1>
       <div className='flex flex-col justify-center items-center mx-auto my-[9.4rem] w-[45rem] bg-green-400 rounded-2xl border-[#5f5e5e] border-2'>
          <Random  />
        
        </div>
         <div className='flex flex-col justify-center items-center mx-auto mt-[-5rem] mb-[8rem] w-[45rem] bg-[#50c3f5] rounded-2xl border-[#5f5e5e] border-2'>
          <Tag/>
        
        </div>
    </div>

  )
}

export default App3
