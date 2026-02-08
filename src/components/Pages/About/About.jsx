import Image from '../Home/Image'
import './About.css'
import '../Home/Home.css'
const About =()=>{
    return(
        <div className="parent-div">
            <div className="sub-div1">
                <Image/>
            </div>
            <div className="sub-div2">
                <h1>About Me</h1>
                <h3>Full Stack Developer</h3><br />
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus quam recusandae minima eveniet, fugiat nostrum et alias laboriosam consectetur repudiandae, reprehenderit expedita explicabo beatae nobis consequuntur amet corrupti sequi nihil.
                Minima itaque quod ratione ea cum facilis harum at nesciunt vel. Ipsum unde dignissimos quidem corporis sint explicabo vitae facilis quam! Recusandae animi possimus odit necessitatibus. Voluptatem alias temporibus a!
                Id dolorem quasi consequuntur molestias porro quidem officia, incidunt, excepturi unde tempore consequatur minus inventore quos nobis quibusdam cupiditate. Repellat enim cupiditate vel architecto eveniet excepturi sunt delectus eligendi reiciendis!</p>
                <button>More About Me</button>
            </div>
        </div>
    )
}
export default About