import { Box, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { getHistoryAPI } from '../services/allAPI'
import { deleteHistoryAPI } from '../services/allAPI'
function History() {

  const [resume, setResume] = useState([])
  const getHistory = async () => {
    try {
      const result = await getHistoryAPI()
      console.log(result);
      setResume(result.data)

    } catch (err) {
      console.log(err);

    }
  }
  useEffect(() => {
    getHistory()
  }, [])

  console.log(resume);

  // const handleRemove = async (id) => {
  //   try {
  //     await deleteHistoryAPI(id)
  //   }
  //   catch (err) {
  //     console.log(err);
  //   }
  // }
  const handleRemove = async (id) => {
  try {
    await deleteHistoryAPI(Number(id))
    // instantly remove it from UI
    setResume(resume.filter(item => item.id !== id))
  } catch (err) {
    console.log(err)
  }
}
  return (
    <div>
      <h1 className="text-center mt-5"></h1>
      <Link to={'/'} style={{ marginTop: "-50px" }} className='float-end me-5'>BACK</Link>
      <Box component="section" className="container-fluid">
        <div className="row">
          {resume?.length > 0 ? resume.map(item => (
            <div key={item?.id} className="col-md-4">
              <Paper elevation={3} sx={{ my: 5, p: 5, textAlign: "center" }}>
                <div className="d-flex align-items-center justify-content-evenly">
                  <h6>Review At: <br />{item?.timeStamp}</h6>
                  <button onClick={() => handleRemove(item?.id)} className='btn btn-danger fs-4 ms-5'><MdDelete /></button>
                </div>
                <div className="border rounded p-3">
                  <img className='img-fluid' src={item?.imgUrl} alt="resume" />
                </div>
              </Paper>
            </div>
          )) : <p>Nothing to display</p>
          }
        </div>
      </Box>
    </div>
  )
}

export default History

// duplicate div add index value too  <div key{index}>
