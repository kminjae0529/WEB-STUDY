import { createRoot } from 'react-dom/client'
import ABox from './ABox'
import BBox from './BBox'
import { useState } from 'react'
createRoot(document.getElementById('root')).render(<App></App>)

function App() {
  const [name, setName] = useState("");
  
  return <>
    <ABox setName={setName}></ABox>
    <BBox name={name}></BBox>
  </>
}