import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import Divider from '@mui/material/Divider';
import { Link } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import Edit from './Edit';
import { addDownloadHistoryAPI } from '../services/allAPI';



function Preview({userInput,finish,resumeId,setUserInput}) {
  console.log(userInput);
  const[downloadStatus,setdownloadStatus]=useState(false)


  const downloadCV=async()=>{
    // getelement to create screenshot
    const input=document.getElementById('result')
    const canvas=await html2canvas(input,{scale:2})
    const imgUrl=canvas.toDataURL('image/png')

    //JsPDF
    const pdf=new jsPDF()
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('resume.pdf')

    // getTimeDate
    const localTimeDate=new Date()
    const timeStamp=`${localTimeDate.toLocaleDateString()},${localTimeDate.toLocaleTimeString()}`

    // add history
    try{
      const result=await addDownloadHistoryAPI({...userInput,timeStamp,imgUrl})
      console.log(result);
      setdownloadStatus(true)
    }
    catch(err){
      console.log(err);
      
    }
  }
  return (

    <div style={{marginTop:"100px"}}>
    
      { userInput.PersonalDetails.name != "" &&
        <div className='flex-column'>
           {finish&& <div className="d-flex flex-wrap justify-content-end align-items-center">
        {/* download */}
            <button onClick={downloadCV} className='btn text-primary fs-2' > <FaFileDownload /></button>
        {/* edit */}
          <div><Edit resumeId={resumeId} setUpdateResume={setUserInput}/></div>
        {/* history */}
        {downloadStatus&&<>
        <Link to={'/history'} className='btn text-primary fs-2'><FaHistory/></Link>
        </>}
            
        {/* back */}
          <Link to={'/resume-generator'} className='btn text-primary fs-2'> <IoChevronBackCircleOutline /></Link>
          
      </div>}
       <Box className=''>
        <Paper elevation={5} id="result" className='p-1'>
          <Typography variant="h4" align='center' component="h2" ><h2>Name:{userInput.PersonalDetails.name}</h2></Typography>
          <Typography variant="subtitle1" align='center' color="blue"><p>job title:{userInput.PersonalDetails.jobTitle}</p></Typography>
          <Typography variant="body2" align='center' color="blue"></Typography>
          <Typography>
            {userInput.PersonalDetails.email} | {userInput.PersonalDetails.location} | {userInput.PersonalDetails.phone}
          </Typography>
          <Typography variant="body2" align='center' mb={4}>
            <Link href={userInput.PersonalDetails.github} target="_blank">Github</Link> |
            <Link href={userInput.PersonalDetails.linkedIn} target="_blank">LinkedIn</Link> |
            <Link href={userInput.PersonalDetails.portfolio} target="_blank">Portfolio</Link>
          </Typography>
          <Divider>Summary</Divider>
          <Typography mb={3}>
            <p>
              {userInput.summary}
              </p>
          </Typography>
          
          <Divider>Education</Divider>
          <h5>{userInput.education.course}</h5>
          <p><span>{userInput.education.college}</span> | <span>{userInput.education.university}</span> | <span>{userInput.education.year}</span></p>
         
          <Divider>Professional Experience</Divider>
          <Typography variant="h6" align='center'>
          <h5>{userInput.experience.job}</h5>
          <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.location}</span> | <span>{userInput.experience.duration}</span></p>
          </Typography>

          <Typography>
            <Divider>Skills</Divider>
          </Typography>
          <Stack spacing={2} direction="row" sx={{flexWrap:'wrap',gap:"10px",padding:"10px"}}>

            
           {
            userInput.skills.map(skill=>(
                <Button variant="contained">{skill}</Button>
            ))
           } 
            

          </Stack>

        </Paper>
      </Box>
        </div>}
         

    </div>
  )
}

export default Preview
