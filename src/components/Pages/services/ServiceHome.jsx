import Card from "./Card"
import { TbBracketsAngle } from "react-icons/tb";
import { FaPenToSquare } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";


const ServiceHome = ()=>{
    const card=[
        {
            Logo:TbBracketsAngle,
            head:"UI/UX Design",
            para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus quam recusandae minima eveniet, fugiat nostrum et alias laboriosam consectetur repudiandae, reprehenderit expedita explicabo beatae nobis consequuntur amet corrupti sequi nihil. ",
            button:"learn more"
        },
        {
            Logo:FaPenToSquare,
            head:"Web Design",
            para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus quam recusandae minima eveniet, fugiat nostrum et alias laboriosam consectetur repudiandae, reprehenderit expedita explicabo beatae nobis consequuntur amet corrupti sequi nihil. ",
            button:"learn more"
        },
        {
            Logo:FaApple,
            head:"App Design",
            para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus quam recusandae minima eveniet, fugiat nostrum et alias laboriosam consectetur repudiandae, reprehenderit expedita explicabo beatae nobis consequuntur amet corrupti sequi nihil. ",
            button:"learn more"
        },
    ]
    return(
        <div>
            {
                card.map((item,index)=>(
                    <Card key={index} card={item}/>
                ))
            }
        </div>
    )
}
export default ServiceHome