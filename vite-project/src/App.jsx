import { useState } from 'react'
import Content from './Content'
import InputForm from './InputForm'
import Search from './Search'
import Header from './Header'
import Footer from './Footer'

function App() {
  const [List, setList] = useState(JSON.parse(localStorage.getItem('shoppinglist')) || [])

  const addItem = (item) => {
     const id =List.length ? List[List.length-1].id + 1 : 1;
     const myNewItem = {id, checked: false, item};
     const listitem = [...List, myNewItem];
     setList(listitem);
       localStorage.setItem('shoppinglist', JSON.stringify(listitem))
     }
  
     const InputClick = (id) => {
      const listitem = List.map((item) => item.id ===id ? {
        ...item, checked: !item.checked} : item
       );
       setList(listitem);
       localStorage.setItem('shoppinglist', JSON.stringify(listitem))
     }
     
      const HandleDelete = (id) => {
        const listitem = List.filter((item) => item.id !== id);
        setList(listitem);
       localStorage.setItem('shoppinglist', JSON.stringify(listitem));
      }
      const [newItem,setNewItem] = useState('')
      
      const HandleSubmit = (e) =>{
       e.preventDefault();
       if (!newItem) return;
       addItem(newItem);
       setNewItem('');
      }
       const [search, setSearch] = useState('')

  return (
    <>
    <Header />
    <InputForm HandleSubmit = {HandleSubmit} newItem = {newItem} setNewItem = {setNewItem} />
    <Search search={search} setSearch={setSearch} />
    <Content List = {List.filter((item) => ((item.item).toLowerCase()).includes((search).toLowerCase()))} 
    InputClick = {InputClick} 
    HandleDelete = {HandleDelete} 
    />
    <Footer length = {List.length} />
    </>
    
  )
}

export default App
