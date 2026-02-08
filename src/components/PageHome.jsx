import ParentHome from "./Pages/Home/ParentHome"
import Navbar from "./Pages/Navbar/Navbar"
import '../index.css'
import About from "./Pages/About/About"
import ServiceHome from "./Pages/services/ServiceHome"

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