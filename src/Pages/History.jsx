import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getHistoryAPI } from '../Services/allAPI'
import { Button } from 'react-bootstrap'


function History() {
  const [gethistory, setgethistory] = useState([])
  useEffect(() => {
    getHistory()
  }, [])
  const getHistory = async () => {
    try {
      const result = await getHistoryAPI()
      console.log(result);
      setgethistory(result.data)

    } catch (err) {
      console.log(err);

    }
  }

  return (
    <>
      <div className='history'>
        <div className='row'>
          <div className='col-lg-6'>
            <h2 className='text-warning' style={{ fontSize: '55px' }}>Watch History </h2>

          </div>
          <div className='col-lg-6 mt-3 ps-5 '>
            <Link className='text-decoration-none text-warning' to={'/home'}> Back to <i class="fa-solid fa-house"></i></Link>

          </div>
        </div>
        <div >
          {gethistory.length > 0 ? <table >
            <thead>
              <tr>
                <th>#</th>
                <th>Caption</th>
                <th >YoutubeUrl</th>
                <th>Date&Time</th>
                <th>...</th>
              </tr>
            </thead>
            <tbody className='my-5'>
              {
                gethistory.map((his, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>{his.caption}</td>
                    <td><a href={his.YoutubeUrl}>{his.YoutubeUrl}</a></td>
                    <td> {his.dateTime}  </td>
                    <td><button className='btn'><i class="fa-solid fa-trash ps-5 text-success "></i></button></td>
                  </tr>
                ))
              }
            </tbody>
          </table> :
            <h2>no Watch history</h2>
          }
        </div>
      </div>
    </>
  )
}

export default History
