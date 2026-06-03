import React,{useState} from 'react'

function App() {
  const [count,setCount]=useState(0)
 

  let increment = ()=>{
    if(count<10){
   setCount(count+1)
    }
 
    console.log({count});
  }
  const reset =()=>{
    setCount(0)
  }
  let decrement = ()=>{
    if(count > 0){
      setCount(count-1)
    }
    console.log(count);
  }
  return (
    <div className="bg-stone-900 text-gray-300 min-h-screen flex justify-center items-center p-4">
      <div className="flex flex-col justify-center items-center border border-gray-700 p-6 w-full max-w-md rounded-lg">
        <p className='text-4xl font-semi-bold mb-5'>{count}</p>
     {/* <button className='bg-red-500' onClick={increment}>Increment</button> */}
     {/* <button className='bg-red-500' onClick={()=>{ count < 10 ?setCount(count+1):count}}>increment</button> */}
         <div className='grid gird-cols-1 sm:grid-cols-3 gap-3 w-full'>
           <button className='px-4 py-3 font-semibold rounded dark:bg-orange-400 dark:text-gray-100 hover:bg-orange-300' onClick={increment}>Increment</button>
          <button className='px-4 py-3 font-semibold rounded dark:bg-orange-400 dark:text-gray-100 hover:bg-orange-300' onClick={decrement}>Decrement</button>
          <button className='px-4 py-3 font-semibold rounded bg-green-700 text-gray-100 hover:bg-green-500' onClick={reset}>Reset</button>

         </div>
         

      </div>
     

    </div>
    
  );
}

export default App;