import { useEffect,useState } from 'react'
import './App.css'

function App() {
   const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/items")
    .then((res)=>res.json())              // converting the items from express
    .then((data)=>setItems(data))       // into javascript objects  
  }, []);

  function renderItems(){
    return items.map((item, i) => {
      return <div key={i}>
        <h3 className="font-bold text-green-500">{item.name}</h3>
        <p>Price: {item.price}</p>
      </div>
    })
  }

  return (
    <div className="bg-blue-500 text-white p-8 text-center rounded">
      <h1 className="text-4xl font-bold mb-4">
       Gadget Shop
      </h1>
      <p className="text-lg">
        Your number one device shop is here with you!
      </p>
      {renderItems()}
    </div>
  )
}

export default App