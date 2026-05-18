import { useState } from 'react'

function App() {
  const [item, setItem] = useState("")
  const [itemList, setList] = useState([])
  const [num, setNum] = useState(1)

  function increment(){
    setNum(num=>num + 1)
  }
  function addItem(){
    if(item.trim() === '') return
    setList(itemList => [...itemList,{ id: num, name : item, done : false}])
    increment()
    setItem('')
  }
  function deleteElement(itemId){
    setList(item => item.filter(value=> value.id !== itemId))
  }
  function done(itemId){
    setList(item => item.map(items => items.id === itemId ? {...items, done : !items.done} : items))
  }

  return (
    <>
      <input 
        type="text" 
        value={item}
        onChange={e=>setItem(e.target.value)}
       />
        <button onClick={addItem}>submit</button>
        {
          itemList.map((item, index, arr)=>(
            <>
              <p style={{color : item.done ? 'green' : 'red'}}>{item.id} {item.name}</p>
              <button onClick={()=>deleteElement(item.id)}>delete</button>
              <button onClick={()=>done(item.id)} className='doneBtn'>{item.done ? 'undone' : 'done'}</button>
            </>
          ))
        }
    </>
  )
}

export default App
