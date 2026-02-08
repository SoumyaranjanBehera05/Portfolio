import './Card.css'
const Card = ({card:{Logo,head,para,button}})=>{
    return(
        <div className="parent-container">  
            <div className="container">
                <h1><Logo/></h1>
                <h1>{head}</h1>
                <p>{para}</p>
                <button>{button}</button>
            </div>
        </div>
    )
}
export default Card