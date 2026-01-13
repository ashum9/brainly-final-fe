import type { ReactElement } from "react"

type ButtonProps = {
    text : string , 
    startIcon? : ReactElement,
    variant : "primary" | "secondary",
    onClick? : () => void,
    loading? : boolean
}

const variantFn = {
    "primary" : "bg-purple-600 text-white",
    "secondary" : "bg-purple-200 text-purple-400 "
}



const defaultStyle = "px-4 py-2 rounded-md font-light flex items-center"

export const Button = ({text , startIcon , variant , onClick , loading} : ButtonProps) => {
    return (
        <button className={`${variantFn[variant]} ${defaultStyle} cursor-pointer ${loading ? "opacity-45" : ""}`} disabled={loading} onClick={onClick} >
            <div className="pr-2" >
                {startIcon}
            </div>
            {text}
        </button>
    )
}

// whenever you are creating a Component -> reusable -> separate dir -> ui

// designing a button 
// generic button 
// mode , text , startIcon , endIcon , size , onClick (fn)

// 1. create and export button 
// 2. Render button 

// interface ButtonProps{
//     variant : "primary" | "secondary";
//     size : "sm" | "md" | "lg";
//     text : string;
//     startIcon? : ReactElement;
//     endIcon? : ReactElement;
//     onClick : () => void ;

// }

// const variantPS = {
//     "primary": "bg-purple-600 text-white",
//     "secondary" : "bg-purple-300 text-purple-600"
// }

// const defaultA = "rounded-md"


// export const Button = (props : ButtonProps) => {
//     return <button className={`${defaultA} ${variantPS[props.variant]} `} >
//         {props.text}
//         </button>
// }
