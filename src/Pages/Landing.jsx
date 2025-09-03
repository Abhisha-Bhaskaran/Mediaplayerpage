import React from 'react'
import { Link } from 'react-router-dom'
import Home from './Home'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Landing() {
  return (
    <>
      {/* first section */}
      <div>
        <div className='row'>
          <div className='col-lg-6 py-5 ps-5'>

            <h2 className='text-warning fw-bold' style={{ fontFamily: "Dancing Script",fontSize:'55px' }}>Welcome to Media player</h2>
            <p style={{ fontFamily: "Dancing Script", fontSize: '25px' }}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni quod, nihil nemo, provident ullam illum consequuntur architecto aperiam obcaecati voluptatibus ex. Vero iste rem facilis voluptates, quis autem eaque quasi. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero eos pariatur neque sit tenetur suscipit minima voluptatum quaerat distinctio, exercitationem tempore dolorum provident officia impedit. Rem debitis accusantium vel dolores!</p>


            <Link to={'/home'}><button className='btn btn-warning'>Get start</button>

            </Link>
          </div>

          <div className='col-lg-6 ps-5 py-5' >
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd09oT8Z_IVsmIAAVm-ekPi7qkKd2Kbwp4WA&s" alt="" />
          </div>

        </div>
        {/* section features */}
        <div>

          <h1 className='feature text-warning  ' style={{ fontFamily: 'Dancing Script',marginLeft:'550px',fontSize:'60px' }}>Features</h1>


          <div className='row m-5'>
            <div className="col-lg-4 ">
              <Card style={{ width: '18rem',backgroundColor:'purple' }}>
                <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJTh64OqXZHG-kcO8SXjD8lmgH_brxaf5o-9J3b5UIib6WkJ3lU0Gcgpr2FOTL6eRe92Y&usqp=CAU" style={{width:'260px',margin:'10px'}} />
                <Card.Body>
                  <Card.Title>Managing Videos</Card.Title>
                  <Card.Text>
                    Users can Upload ,view and Remove the videos
                  </Card.Text>
                  {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
              </Card>
            </div>
            <div className="col-lg-4 ">
              <Card style={{ width: '18rem',backgroundColor:'purple' }}>
                <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk4g_faVlNbxEkCFps5kwCyz1ZcLAEvOLtHQ&s" style={{width:'260px',margin:'10px'}} />
                <Card.Body>
                  <Card.Title>Categorys Videos</Card.Title>
                  <Card.Text>
                    Users can categorys the videos by drag and drop features
                  </Card.Text>
                  {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
              </Card>
            </div>
            <div className="col-lg-4 ">
              <Card style={{ width: '18rem',backgroundColor:'purple' }}>
                <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAeP21KD6Yil2RiZh8rXS2iIs68_GMA0DQQg&s" style={{width:'260px',margin:'10px'}} />
                <Card.Body>
                  <Card.Title>Managing History</Card.Title>
                  <Card.Text>
                    Users can manage the watch history of all videos
                  </Card.Text>
                  {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
              </Card>
            </div>


          </div>

        </div>
        {/* video embeded */}
        <div>
          <div className='row border border-5 border-light' style={{height:'450px',width:'980px',margin:'150px'}}>
            <div className="col-lg-6">
              <h3 className='text-primary p-3' style={{ fontFamily: 'Dancing Script'}}>Simple, Fast and Powerfull</h3>
              <p><span style={{color:'Red'}}>Play Everything</span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci quasi minima error. Labore sint odio repellat cum aut, voluptas aliquam, tenetur laborum quisquam doloremque molestias inventore assumenda ipsam voluptate vel.</p>
               <p><span style={{color:'Red'}}>Manage videos</span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci quasi minima error. Labore sint odio repellat cum aut, voluptas aliquam, tenetur laborum quisquam doloremque molestias inventore assumenda ipsam voluptate vel.</p>
                <p><span style={{color:'Red'}}>Watch History</span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci quasi minima error. Labore sint odio repellat cum aut, voluptas aliquam, tenetur laborum quisquam doloremque molestias inventore assumenda ipsam voluptate vel.</p>
            </div>
            <div className="col-lg-6">
              <iframe className='p-2' width="480" height="450" src="https://www.youtube.com/embed/viW44cUfxCE?si=eY-3bIE3QoRICG9x&amp;start=22" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default Landing
