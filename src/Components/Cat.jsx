import React, { useEffect, useState } from 'react'
import { Button, Col, Modal, Row } from 'react-bootstrap'
import { addCategoryAPI, deleteCategoryAPI, deleteVideoAPI, getCategoryAPI, updateCategoryAPI } from '../Services/allAPI';
import { toast } from 'react-toastify';
import VideoCard from './VideoCard';

function Cat({setdeleteCatVideoResponse,updateCateResponse}) {
      const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
      const [category , setCategory] =useState("");
      const [getcategory,setgetcategory]=useState("");
      const [deleteCategory,setdeleteCategory]=useState("");
      console.log(category);
      useEffect(()=>{
        getCateory()

      },[updateCateResponse])
      const getCateory=async()=>{
        try{
            const result= await getCategoryAPI()
            console.log(result);
            setgetcategory(result.data)
            // getCateory()
            
        }catch(err){
            console.log(err);
            
        }
      
      }
      
      const handleCategory= async()=>{
        if(category){
          // api call
          try{
             
            const result=await addCategoryAPI({name:category,videos:[]})
            console.log(result);
            if(result.status>=200 && result.status<300){
              handleClose()
              getCateory()
              toast.success("Category created successfully")
              // setCategory("")
            }
            
          }catch(err){
            console.log(err);
            
          } 
    }
    else{
      toast.warning("Enter the field")
    }
  }

        const deleteCategorys= async(catID)=>{
          try{
             
            const result=await deleteCategoryAPI(catID)
            console.log(result);
            if(result.status>=200 && result.status<300){
              getcategory()
              // setdeleteCategory()
            }
            
          }catch(err){
            console.log(err);
            
          }
        }

        const videoDroped=async(e,categoryDetails)=>{
          console.log(`dropped category id ${categoryDetails.id}`);
          console.log(categoryDetails);
          
          const videoDetails=JSON.parse(e.dataTransfer.getData("videoDetails"))
          console.log(videoDetails);
          categoryDetails.videos.push(videoDetails)
          try{
          const result= await updateCategoryAPI(categoryDetails.id,categoryDetails)
          console.log(result);
          
              if(result.status>=200 && result.status<300){
                // getcategory()
                getCateory()
              const result1=  await deleteVideoAPI(videoDetails.id)
              if(result1.status>=200 && result1.status<300){
                setdeleteCatVideoResponse(result1)
                
              }  
                
              }
          }
          catch(err){
            console.log(err);
            
          }
          
        }
        const catdragstart=(e,categoryDetails,videoDetails)=>{
          console.log("cat videograg started");
          const data={categoryDetails,videoDetails}
          console.log(data);
          e.dataTransfer.setData("catvideoDetails",JSON.stringify(data))
          
          
        }

    
  return (
    <>
     <div className='d-lg-flex justify-content-between align-items-center mt-5'>
        <h2 className='text-info'  style={{ fontFamily: "Dancing Script"}}>CATEGORIES</h2>
        <button onClick={handleShow} className='btn me-5' style={{backgroundColor:"#031b32ff",fontWeight:"bold",color:"white"}}><i className="fa-solid fa-plus"></i></button>
      </div>
    {getcategory.length>0 ?
     getcategory.map((item)=>
     (<div onDrop={(e)=>videoDroped(e,item)} onDragOver={(e)=>e.preventDefault()} className='d-lg-flex justify-content-between align-items-center mt-5 flex-column' style={{border:"2px solid white"  , width:'100%' , borderRadius:"10px"}}>
      <div className='d-flex' > <h5>{item.name}</h5>
              <button onClick={()=>deleteCategorys(item.id)} className='btn' ><i className="fa-solid fa-trash "></i></button>
</div>
        <Row >
         {

          item.videos.length>0 &&
          item.videos.map(video=>(
             <Col lg={4} md={6} sm={12} draggable={true} onDragStart={(e)=>catdragstart(e,item,video)} >
          <VideoCard insideCategory={true} displaydata={video}/>
          </Col>
          ))
         }
        </Row>
        
        </div>
        )):
        <h6>No Category created yet</h6>
        }


        <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Category Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                 <div className='d-lg-flex justify-content-between align-items-center ms-2' style={{border:"2px solid white" , height:'4rem' , width:"90%" , borderRadius:"10px"}}>
        
                  <input  onChange={(e)=>setCategory(e.target.value)}  style={{width:"90%" , height:"3rem"}} type="text" placeholder='Category Name' className='form-control ms-2' />
                 </div>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={handleClose}>
                    Cancel
                  </Button>
                  <Button onClick={handleCategory} variant="primary">Add</Button>
                </Modal.Footer>
              </Modal>
              
          
    </>
  )
}

export default Cat