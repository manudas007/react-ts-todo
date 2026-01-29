import React from 'react'

type Input ={
  inputValue:string;
  setInputValue:React.Dispatch<React.SetStateAction<string>>;
}

function Input({inputValue,setInputValue}:Input) {
  return (
    <input value = {inputValue} onChange={(e)=>setInputValue(e.target.value)} className='bg-amber-50 rounded text-black text-sm p-1'/>
  )
}

export default Input