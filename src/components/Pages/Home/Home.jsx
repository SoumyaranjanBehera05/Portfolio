import { MdFacebook } from 'react-icons/md'
import './Home.css'
import { IoLogoWhatsapp } from 'react-icons/io'
import { FaInstagram } from 'react-icons/fa'
import { BsFileMusicFill } from 'react-icons/bs'
import Image from './Image'
const Home = () => {
    return (
        <div className="maindiv">

            <div className="subdiv-2">
                <div className="sub-1">
                    <h3>Hello, Its Me</h3>
                    <h2>Soumya</h2>
                    <h3>And I'm a Developer</h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi mollitia dolore impedit alias! Aliquam tempore quod suscipit ea incidunt eligendi quos, rerum similique dicta odio blanditiis, eaque cum distinctio assumenda!
                    </p>
                </div>
                <div className="sub-2">
                    <MdFacebook size={20} style={{ margin: "10px" }}/>
                    <IoLogoWhatsapp size={20} style={{ margin: "10px" }}/>
                    <FaInstagram size={20} style={{ margin: "10px" }}/>
                    <BsFileMusicFill size={20} style={{ margin: "10px" }}/>
                </div>
                <div className="sub-3">
                    <button>More About Me</button>
                </div>
            </div>
            <Image/>
        </div>
    )
}
export default Home