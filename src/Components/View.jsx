import React, { useEffect, useState } from 'react'
import VideoCard from './VideoCard'
import { Row,Col} from 'react-bootstrap'
import { addVideoAPI, deleteVideoAPI, getVideoAPI, updateCategoryAPI } from '../Services/allAPI'


function View({addVideoresponse,deleteCatVideoResponse,setupdateCateResponse}) {
  const [allVideos,setallVideos]=useState([])
  const [deleteVideoResponse,setDeleteVideoResponse]=useState({})
  useEffect(()=>{
    getAllVideos()
  },[addVideoresponse,deleteVideoResponse,deleteCatVideoResponse])

  const getAllVideos=async()=>{
    try{
      const result=await getVideoAPI()
      console.log(result);
      setallVideos(result.data)
      
    }catch(err){
      console.log(err);
      

    }
  }
  const catvideoDropped=async(e)=>{
    console.log(`videodroped`);
    const data =JSON.parse(e.dataTransfer.getData("catvideoDetails"))
    console.log(data);
    const {categoryDetails,videoDetails}=data
    try{
      const result=await addVideoAPI(videoDetails)
      if(result.status>=200 && result.status<300){
        getAllVideos()
        categoryDetails.videos=categoryDetails.videos.filter(video=>video.id !=videoDetails.id)
        const result= await updateCategoryAPI(categoryDetails.id,categoryDetails)
        if(result.status>=200 && result.status<300){
          setupdateCateResponse(result)
        }
      }

    }
    catch(err){
      console.log(err);
      

    }
    
    
  }
  return (
    <>
    <Row className='g-0' onDrop={(e)=>catvideoDropped(e)} onDragOver={(e)=>e.preventDefault()}>
      {
       allVideos.length> 0 ? 
       allVideos.map(video=>(
       <Col   >
        <VideoCard displaydata={video} setDeleteVideoResponse={setDeleteVideoResponse}/>
        </Col>
        
       ))
      
      
        :
        <div className='fw-bold mt-3 text-primary'> No video added yet</div>
      }
    </Row>
    </>
  )
}

export default View