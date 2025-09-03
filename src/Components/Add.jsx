import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addVideoAPI } from '../Services/allAPI';



function Add({setAddVideoResponse}) {
  const [Videodetails, setVideodetails] = useState({ caption: "", imgUrl: "", YoutubeUrl: "" })
  console.log(Videodetails);
  const [isInvalidUrl, setisInvalidUrl] = useState(false)


  const [show, setShow] = useState(false)

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const getEmbededUrl = (url) => {
    if (url.includes("v=")) {
      const videoId = url.split("v=")[1].slice(0, 11)
      setVideodetails({ ...Videodetails, YoutubeUrl: `https://www.youtube.com/embed/${videoId}` })
      setisInvalidUrl(false)

    }
    else {
      setVideodetails({ ...Videodetails, YoutubeUrl: "" })
      setisInvalidUrl(true)
    }
  }
  const handleUpload =async () => {
    const { caption, imgUrl, YoutubeUrl } = Videodetails
    if (caption && imgUrl && YoutubeUrl) {
      // api call

      try{

      const resultr = await addVideoAPI(Videodetails)
      console.log(resultr);
      if(resultr.status>=200 && resultr.status<300){
        setAddVideoResponse(resultr)
        setAddVideoResponse(resultr)
        toast.success(`${resultr.data.caption} Added to your collection`)
        handleClose()
        setVideodetails({caption:"",imgUrl:"",YoutubeUrl:""})
      }
      
      }
      catch(err){
        console.log(err);
        
      }
    }
    else {
      toast.warning("Enter the field completely")
    }
  }

  return (
    <div>
      <div className='row m-4 d-flex'>
        <div className='col-6  '>
          <h2 className='text-warning'>Upload a new video <button className='btn btn-warning rounded-circle' onClick={handleShow}>+</button>  </h2>
        </div>
        {/* <div className='col-6  ps-5  '>
          <Link className='text-decoration-none text-warning' to={'/home'}>Back to<i class="fa-solid fa-house"></i></Link>
        </div> */}
      </div>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title style={{ fontFamily: 'dancing script' }} className='text-success'><h1>Video Details.</h1></Modal.Title>
        </Modal.Header>
        <p className='text-light ps-3' style={{ fontFamily: 'cursive' }}>please fill the following fields </p>

        <Modal.Body>
          <div className='shadow' style={{ height: '250px', width: '350px', border: '2px' }}>

            <input onChange={(e) => setVideodetails({ ...Videodetails, caption: e.target.value })} style={{ width: '450px', height: '55px' }} className='form-control' type="text" placeholder=' Video Caption' /> <br /> <br />
            <input onChange={(e) => setVideodetails({ ...Videodetails, imgUrl: e.target.value })} style={{ width: '450px', height: '55px' }} className='form-control' type="text" placeholder='Image Url' /> <br /> <br />

            <input onChange={(e) => getEmbededUrl(e.target.value)} style={{ width: '450px', height: '55px' }} className='form-control' type="text" placeholder='Youtube Url' />
            {
              isInvalidUrl && <h6 className='text-danger fw-bold mt-2'>Invalid Youtube url</h6>
            }
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleUpload} variant="primary">Upload</Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Add