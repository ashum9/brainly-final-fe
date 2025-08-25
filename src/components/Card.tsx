import { Share } from "../assets/ui/icons/Share"

type CardProps = {
    title : string ,
    link : string 
}

export const Card = ({title , link } : CardProps) => {
    return(
        <div>
        <div className="p-4 bg-white rounded-md  border-gray-200 max-w-72 border " >

        <div className="flex justify-between items-center " >
           <div className="flex items-center text-md " >
            <div className="pr-2" >
                <Share />
            </div>
            {title}
           </div>
           <div className="flex">
            <div className="pr-2" >
                <a href={link} target="_blank">
                    <Share />
                </a>
            </div>
            <Share />
           </div>
        </div>

        <div className="pt-4" >
            {
              <iframe className="w-full" src={link.replace("watch?v=" , "embed/")} title="YouTube video player"  ></iframe>
            }
        </div>


        </div>
        </div>
    )
}