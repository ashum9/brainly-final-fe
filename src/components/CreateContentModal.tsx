import { CrossIcon } from "../assets/ui/icons/CrossIcon"
import { Button } from "./Button"

// @ts-ignore
const CreateContentModal = ({open , onClose }) => {
  return (
    <div>
        {open && <div className="w-screen h-screen top-0 left-0 bg-slate-500 fixed opacity-80 flex justify-center " >
       <div className="flex flex-col justify-center" >
        <span className="bg-white p-4 rounded opacity-100 ">
          <div className="flex justify-end " >
            <div onClick={onClose} className="cursor-pointer" >
              <CrossIcon />
            </div>
          </div>
          <div>
            <Input placeholder={"title"} />
            <Input placeholder={"link"} />
          </div>
          <div className="flex justify-center">
            <Button variant="primary" text="submit" />
          </div>
          
        </span>
       </div>
        </div>
   }
       </div>
  )
}

export default CreateContentModal


function Input({onChange , placeholder} : {onChange : () => void , placeholder : string}){
  return <div>
    <input placeholder={placeholder} type={"text"} className="px-4 py-2 m-2 border rounded" onChange={onChange} ></input>
  </div>
}