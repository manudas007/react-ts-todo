import './App.css'
import ImageHeader from './components/ImageHeader'
import React, { useState } from 'react'
import Input from './components/Input'
import Button from './components/Button'
import ListItems from './components/ListItems'
type Items = {
  id:string,
  item: string
}
function App() {
  const [items, setItems] = useState<Items[]>([])
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (event : React.FormEvent<HTMLFormElement>) =>{
    event.preventDefault();
    setItems((prev)=>[...prev,{id:Date.now().toString(),item:inputValue}]);
    setInputValue("");
  }
  const handleDelete = (id:string) =>{
    setItems((prev)=>prev.filter((item)=>item.id !== id));
  }
  return (
    <div className='h-screen flex flex-col justify-center items-center'>
      <ImageHeader/> 
      <div className='w-[250px] mt-1.5'>
        <form className='bg-amber-950 flex flex-col space-y-1.5' onSubmit={handleSubmit}>
            <Input inputValue={inputValue} setInputValue={setInputValue}/>
            <Button type='submit' className='bg-amber-700 rounded' >Add</Button>
        </form>
      </div>
      <ListItems handleDelete={handleDelete}  items={items}/>
    </div>
  )
}

export default App
