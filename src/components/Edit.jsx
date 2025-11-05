import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from "react-icons/fa";
import { TextField } from '@mui/material';
import { RxCross2 } from 'react-icons/rx';
import { editResumeAPI, getResumeAPI } from '../services/allAPI';
import swal from 'sweetalert'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeId, setUpdateResume }) {
  console.log(resumeId);


  const [userInput, setUserInput] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [userSkill, setUserSkill] = React.useState("");


  // getEditResumedetails
  const getEditResumeDetails = async () => {
    try {
      const result = await getResumeAPI(resumeId)
      console.log(result);

      setUserInput(result?.data)
    } catch (err) {
      console.log(err);

    }

  }

  React.useEffect(() => {
    resumeId && getEditResumeDetails()
  }, [resumeId])


  // const addSkill = () => {
  //   if (userSkill) {
  //     if (userInput.skills.includes(userSkill)) {
  //       alert("skill already exist...add another one")
  //     }
  //     else {
  //       setUserInput({ ...userInput, skills: [...userInput.skills, userSkill] })
  //     }
  //   }
  // }
  const addSkill = () => {
    if (userSkill.trim()) {
      const currentSkills = userInput.skills || []; // ensure array
      if (currentSkills.includes(userSkill)) {
        alert("Skill already exists... add another one");
      } else {
        setUserInput({ ...userInput, skills: [...currentSkills, userSkill] });
        setUserSkill(""); // clear input after adding
      }
    }
  };



  const removeSkill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })
  }


  const handleUpdate = async () => {
    try {
      const result = await editResumeAPI(userInput?.id, userInput)
      console.log(result);
      handleClose()
      setUpdateResume(result?.data)
      swal('Updated', 'Successfully Updated Resume!', 'success')
    }
    catch (err) {
      console.log(err);
      swal("Error!", "Failed to update your resume.", "error");
    }
  }


  return (
    <div>
      <button className='btn text-primary fs-2 ' onClick={handleOpen} > <FaEdit /></button>


      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal details */}
            <h3>Personal Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Full Name" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, name: e.target.value } })} value={userInput?.PersonalDetails?.name} />
              <TextField id="standard-basic" label="Job title" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, jobTitle: e.target.value } })} value={userInput?.PersonalDetails?.jobTitle} />
              <TextField id="standard-basic" label="location" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, location: e.target.value } })} value={userInput?.PersonalDetails?.location} />
            </div>
            {/* contact details */}
            <h3>Contact Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Email" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, email: e.target.value } })} value={userInput?.PersonalDetails?.email} />
              <TextField id="standard-basic" label="Phone Number" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, phone: e.target.value } })} value={userInput?.PersonalDetails?.phone} />
              <TextField id="standard-basic" label="Github Profile link" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, github: e.target.value } })} value={userInput?.PersonalDetails?.github} />
              <TextField id="standard-basic" label="LinkedIn Profile link" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, linkedIn: e.target.value } })} value={userInput?.PersonalDetails?.linkedIn} />
              <TextField id="standard-basic" label="Portfolio link" variant="standard"
                onChange={e => setUserInput({ ...userInput, PersonalDetails: { ...userInput.PersonalDetails, portfolio: e.target.value } })} value={userInput?.PersonalDetails?.portfolio} />
            </div>
            {/* education details */}
            <h3>Education Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Course Name" variant="standard"
                onChange={e => setUserInput({ ...userInput, education: { ...userInput.education, course: e.target.value } })} value={userInput?.education?.course} />
              <TextField id="standard-basic" label="College Name" variant="standard"
                onChange={e => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })} value={userInput?.education?.college} />
              <TextField id="standard-basic" label="University" variant="standard"
                onChange={e => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })} value={userInput?.education?.university} />
              <TextField id="standard-basic" label="Year of Passout" variant="standard"
                onChange={e => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })} value={userInput?.education?.year} />
            </div>
            {/* Professional details */}
            <h3>Professional Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Job or Internship" variant="standard"
                onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, job: e.target.value } })} value={userInput?.experience?.job} />
              <TextField id="standard-basic" label="Company Name" variant="standard"
                onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} value={userInput?.experience?.company} />
              <TextField id="standard-basic" label="Location" variant="standard"
                onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, location: e.target.value } })} value={userInput?.experience?.location} />
              <TextField id="standard-basic" label="Duration" variant="standard"
                onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} value={userInput?.experience?.duration} />
            </div>
            {/* Skills */}

            <h3>Skills</h3>
            <div spacing={2} className='d-flex flex-wrap align-items-center'>
              <TextField id="standard-basic" label="Add Skill" variant="standard"
                onChange={e => setUserSkill(e.target.value)} value={userSkill} />
              <Button className='me-3' variant="text" sx={{ maxWidth: '40px' }} onClick={addSkill}>Add</Button>


            </div>
            {/* Added Skills */}
            <h5>Added Skills: </h5>
            <div className="d-flex flex-wrap justify-content-between">
              {userInput?.skills?.length > 0 && userInput?.skills?.map(skill => (<span className='btn btn-primary d-flex justify-content-center align-items-center'>{skill} <button className='btn text-light fs-5' onClick={() => removeSkill(skill)}><RxCross2 />
              </button></span>))}
            </div>
            {/* Professional Summary */}

            <h3>Professional Summary</h3>
            <div className='d-flex row p-3'>
              <TextField
                id="standard-multiline-static"
                label="Write a summary of yourself"
                multiline
                rows={4}
                defaultValue="Eg: I'm a passionate full-stack developer with hands-on experience in React,Node..."
                variant="standard"
                value={userInput?.summary}
                onChange={e => setUserInput({ ...userInput, summary: e.target.value })} />
            </div>
            <Button onClick={handleUpdate}>Update</Button>



          </Typography>
        </Box>
      </Modal>

    </div>
  )
}

export default Edit
