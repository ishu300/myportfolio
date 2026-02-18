import Card from "./Card";
import "./Certificates.css"; 
import img from "./upgrad.png";

const Certificates = () => {
  return (
    <>
 <section className="certificate-section" id="Certificates">
      <div className="left-slider">
      <div className="circleline-div">
        <div className="circle-div"></div>
        <div className="line-div"></div>
        <div className="circle-div"></div>
        </div>
        <div className="certificate-info">
          <div className="upgrad-div">
            <ul>
            <h3>FSD</h3>
              <li>COURSE NAME: Full Stack Software Development</li>
              <li>INSTITUTE NAME : Upgrad</li>
              <li>UNIVERSITY NAME: Golden Gate University (USA, San Fransico) </li>
              </ul>
          </div>
          <div className="ccsu-div">
            <ul>
            <h3>Graduation Certificate</h3>
              <li>DEGREE: BCA</li>
              <li>PASSING YEAR: 2023</li>
              <li>CGPA: 8.2</li>
            </ul>
          </div>
          </div>
          </div>
    <div className='slider'>
  <Card title="FSD" image={img}/>
           <Card/>
        </div>
       
   
 </section>


    </>
    
  )
}

export default Certificates
