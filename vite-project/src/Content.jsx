import React from 'react'


const Content = ({List, InputClick, HandleDelete}) => {
  return (
    <main>
        {List.length ?
        (<div>
        {List.map((item) => (
            <div key = {item.id} className='listItem'>
                 <input type ='checkbox'
                 checked = {item.checked}
                 onChange={() => {InputClick(item.id)}}
                 />
                <label onDoubleClick={() => {InputClick(item.id)}}>{item.item}</label>
                <button onClick={() => {HandleDelete(item.id)}}>Delete</button>
            </div>
                            )
                  )
        }
         </div>
        )
       : (<p>Your list is empty</p>)
        }
    </main>
    
  )
}

export default Content