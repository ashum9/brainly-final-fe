import { Plus } from "./assets/ui/icons/Plus"
import { Share } from "./assets/ui/icons/Share"
import { Button } from "./components/Button"


const App = () => {
  return (
    <div>   
      <Button text="add content" variant="primary" startIcon={<Plus />} /> 
      <Button text="share brain" variant="secondary" startIcon={<Share />} /> 
    </div>
  )
}

export default App
