import React from 'react'
import Button from 'react-bootstrap/esm/Button'
import { Link } from 'react-router-dom'


function Footers() {
  return (
    <div className='footer'>
      <div className='row'>
         <div className="col-lg-3 mt-4 m-3">
          <h4>Media player</h4>
          <p className='d-block'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur molestiae ipsum, quos aut veniam enim provident deserunt dicta, id dolores inventore numquam accusantium ex minus. Quidem dolor ipsa excepturi optio?</p>
         </div>
         <div className="col-lg-2 mt-4 m-4">
          <h4>Links </h4>
          <Link className='text-decoration-none' to={'/'}>Landing</Link><br />
           <Link  className='text-decoration-none'  to={'/Home'}>Home</Link> <br />
          <Link  className='text-decoration-none'  to={'/History'}>History</Link> <br />

         </div>
         <div className="col-lg-2 mt-4">
          <h4>Guides</h4>
          <Link  className='text-decoration-none '  to={'/'}>React</Link> <br />
         <Link className='text-decoration-none'  to={'/'}>Reactrouter</Link> <br />
          <Link  className='text-decoration-none' to={'/'}>ReactBootstrap</Link>

         </div>
         <div className="col-lg-3 mt-4 ">
          <h4>Contact Us</h4> 

          <div className='d-flex '>
            <input type="text"  className='form-control' placeholder='Enter email'/><button className='btn' style={{background:'red'}}><i className='fa-solid fa-arrow-right'></i></button></div>
            <div className='d-flex mt-3'>
          <i className='fa-brands fa-github text-primary fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-facebook fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-twitter fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-instagram fa-xl me-3 text-light'></i>
          <i className='fa-brands fa-phone fa-xl me-3 text-light'></i>
          
         </div>
         </div>
         
      </div>
    </div>
  )
}

export default Footers