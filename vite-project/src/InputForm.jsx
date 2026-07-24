import React from 'react'

const InputForm = ({HandleSubmit,newItem,setNewItem}) => {
  return (
    <form className='inputContainer' onSubmit={HandleSubmit}>
       <input type='text' 
       placeholder='Add item' 
       className='inputOne'
       value={newItem}
       onChange={(e) => setNewItem(e.target.value)}
       />
       <button className='buttonOne'>+</button> 
    </form>
  )
}

export default InputForm