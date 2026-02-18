import "./Home.css";
import robot from "./robo.png";
import { TypeAnimation } from 'react-type-animation';
const Home = () => {
  return (
    <>
   
    <section className="hero-section" id="Home">
     
     <div className="home-content">
        <div className="hero-description">
        <div className="line1">I'M</div>
         <div className="line2">ISHU SAINI</div>
          <div className="line3">
             <TypeAnimation
      sequence={[
        'FRONTEND DEVELOPER', 500,
        'UI/UX ENTHUSIAST', 500,
        ]}

      speed={50}
      repeat={Infinity}
    />
          </div>
         <a href="#Contact" className="btn">Hire Me</a>
     </div>

     <div className="hero-image">
 <img src={robot} alt="Ishu"/>
     </div>
     </div>
     
    </section>

    
    </>
  )
}

export default Home
