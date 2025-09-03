import React, { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Modal from 'react-bootstrap/Modal';
import { deleteVideoAPI, saveHistoryAPI } from '../Services/allAPI';


function VideoCard({displaydata,setDeleteVideoResponse,insideCategory}) {
  console.log(displaydata);
  
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow =async () =>{
    setShow(true);
  const {caption,YoutubeUrl}=displaydata
  const localTime=new Date()
  const dateTime= localTime.toLocaleString()
  const history={caption,YoutubeUrl,dateTime}
  try{
    const result=await saveHistoryAPI(history)
  }catch(err){
    console.log(err);
    

  }
  
  setShow(true);
}
  const deleteVideo=async()=>{
    try{
      const result=await deleteVideoAPI(displaydata?.id)
      console.log(result);
      if(result.status>=200 && result.status<300){
        setDeleteVideoResponse(result)
      }
      
    }
    catch(err){
        console.log(err);
        
    }
  }
  const videoDragStarted=(e,videoDetails)=>{
    console.log(`video drag started with video id ${videoDetails.id}`);
    e.dataTransfer.setData("videoDetails",JSON.stringify(videoDetails))

  }
  return (

    <>

      <div>
        <Card  className='mt-3  my-1' style={{ width: '14rem ', height:'20rem'  }} draggable={true} onDragStart={(e)=>videoDragStarted(e,displaydata)}>
          <Card.Img onClick={handleShow} variant="top" className='m-1' style={{ width: '200px', height: '220px' }} src={displaydata.imgUrl} />
          <Card.Body>
              <Card.Title className='d-flex align-item-center'>{displaydata.caption}
      { !insideCategory &&
       <button onClick={deleteVideo} className='btn ps-4 '><i class="fa-solid fa-trash text-danger "></i></button>
            }   
                </Card.Title> 
          </Card.Body>

        </Card>
        <Modal size='lg'
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>{displaydata.caption}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
              <iframe className='w-100' height='315' src={`${displaydata.YoutubeUrl}?autoplay=1`} title='Youtube video' frameborder="0"></iframe>
          </Modal.Body>

        </Modal>

      </div>
    </>
  )
}

export default VideoCard