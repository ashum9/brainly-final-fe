import { useState } from "react"
import { Plus } from "./assets/ui/icons/Plus"
import { Share } from "./assets/ui/icons/Share"
import { Button } from "./components/Button"
import { Card } from "./components/Card"
import CreateContentModal from "./components/CreateContentModal"


const App = () => {

  const [modalOpen , setModalOpen] = useState(true)

  return (
    <div className="mt-2">   
     <CreateContentModal open={modalOpen} onClose={() => {
      setModalOpen(false)
     }} />
      <div className="flex justify-end gap-4" >
        <Button onClick={() => setModalOpen(true)} text="add content" variant="primary" startIcon={<Plus />} /> 
        <Button text="share brain" variant="secondary" startIcon={<Share />} /> 
      </div>
      <div className="flex gap-4 pl-2 " >
        <Card title="ashum go" link="https://www.youtube.com/watch?v=lkkGlVWvkLk" />
        <Card title="ashum go" link="https://www.youtube.com/watch?v=lkkGlVWvkLk" />
      </div>
    </div>
  )
}

export default App
