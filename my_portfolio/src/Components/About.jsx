import "./About.css";
import Card from "./Card";
import fsd from "./front.png"
import php from "./php.png"
import git from "./git.png"
const About = () => {
  return (
    <section className='about-section' id='About'>
     <div className="left-div">
      <div className="circle-line">
        <div className="circle-class"></div>
        <div className="line-class"></div>
        <div className="circle-class"></div>
        <div className="line-class"></div>
        <div className="circle-class"></div>
        </div>
        <div className="personal-info">
          <div className="name-class">
            <ul>
            <h3>Personal Info</h3>
              <li>NAME: ISHU SAINI</li>
              <li>AGE:22</li>
              <li>GENDER: MALE</li>
              <li>LANGUAGE: ENGLISH&HINDI</li>
            </ul>
          </div>
          <div className="degree-class">
            <ul>
            <h3>Education</h3>
              <li>DEGREE: BCA</li>
              <li>PASSING YEAR: 2023</li>
              <li>CERTIFICATE: FSD</li>
              <li>CGPA: 8.2</li>
            </ul>
          </div>
          <div className="skills-class">
            <ul>
            <h3>Skills</h3>
              <li>React specialist in web development</li>
              <li>PHP</li>
              <li>MYSQL</li>
              <li>GIT&GITHUB</li>
            </ul>
          </div>
        </div>
     </div>
     <div className="right-div">
      <Card title ="Front End Development" image={fsd}/>
      <Card title ="Php&Sql" image={php}/>
      <Card title ="Git&Github" image={git}/>
     </div>
    </section>
  )
}

export default About
