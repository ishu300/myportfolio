import "./Contact.css"
import contactImg from "./robo.png";
const Contact = () => {
  return (
   <>
    <section className="contact-section" id="Contact">
        <div className="leftdiv">
        <div className="insideleftdiv"><img  src={contactImg} alt="" width={900} height={700}></img></div>  
        </div>
        <div className="rightdiv">
        <div className="insiderightdiv">
            <form>
            <div className="form-group">
             <label>Name:</label>
            <input type="text" placeholder="enter your name"></input>
            </div>
            <div className="form-group">
            <label>Mobile Number:</label>
            <input type="number" placeholder="enter your mobile number"></input>
            </div>
             <div className="form-group">
             <label>Email Id:</label>
            <input type="text" placeholder="enter your email id"></input>
            </div>
             <div className="form-group">
             <label>Message:</label>
             <textarea name="message" rows="4" cols="40" placeholder="Enter your message"></textarea>
             </div>
             
           </form>
          </div>
        </div>
      
    </section>
   </>
  )
}

export default Contact
