import type { ReactElement } from "react"

type ButtonProps = {
    text : string , 
    startIcon? : ReactElement,
    variant : "primary" | "secondary",
    onClick? : () => void
}

const variantFn = {
    "primary" : "bg-purple-600 text-white",
    "secondary" : "bg-purple-200 text-purple-400 "
}

const defaultStyle = "px-4 py-2 rounded-md font-light flex items-center"

export const Button = ({text , startIcon , variant , onClick} : ButtonProps) => {
    return (
        <button className={`${variantFn[variant]} ${defaultStyle} cursor-pointer `} onClick={onClick} >
            <div className="pr-2  " >
                {startIcon}
            </div>
            {text}
        </button>
    )
}