import { GiPyromaniac } from "react-icons/gi"
import './Navbar.css'

const Navbar = ({ nav }) => {
    return (
        <div className="main-div">
            <div className="part-1">
                <GiPyromaniac />
            </div>
            <div className="part-2">
                <ul className="ul-list">
                    {
                        nav.map((e) => (
                            <li>{e}</li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
export default Navbar