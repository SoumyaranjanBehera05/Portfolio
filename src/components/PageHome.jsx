import ParentHome from "./Home/ParentHome"
import Navbar from "./Navbar/Navbar"
import '../index.css'
import About from "./About/About"
import ServiceHome from "./services/ServiceHome"

const PageHome = ()=>{
    const nav=["Home","About","Services","Skills","Project","concat"]
    return(
        <div className="main-page">
            <Navbar nav={nav}/>
            <ParentHome/>
            <About/>
            <ServiceHome/>
        </div>
    )
}
export default PageHome