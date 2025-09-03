import React, { useState } from 'react'
import Add from '../Components/Add'
import { Link } from 'react-router-dom'
import View from '../Components/View'
import Cat from '../Components/Cat'

function Home() {
  const [updateCateResponse,setupdateCateResponse]=useState({})
  const [deleteCatVideoResponse,setdeleteCatVideoResponse]=useState({})
  const [addVideoresponse, setAddVideoResponse]=useState({})
  return (
    <div>

      <div className='row'>
        <div className='col-lg-9'>

          <Add setAddVideoResponse={setAddVideoResponse}/>

        </div>
        <div className='col-lg-3 fw-bold mt-4'>
          <Link className='m-4 text-decoration-none text-warning' to={'/history'}>  Watch History </Link>

        </div>


      </div>


      <div className='row '>
        <div className='col-lg-8'>
          <h1 className='text-primary ms-5' style={{fontFamily:'dancing script'}}> <u>All Videos </u></h1>
          <View addVideoresponse={addVideoresponse}setupdateCateResponse={setupdateCateResponse}deleteCatVideoResponse={deleteCatVideoResponse} />
         
        </div>
         <div className='col-lg-4'>
<Cat  updateCateResponse={updateCateResponse} setdeleteCatVideoResponse={setdeleteCatVideoResponse}/>
          </div>
      </div>

    </div>
  )
}

export default Home
