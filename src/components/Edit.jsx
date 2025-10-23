import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import { RiFileEditFill } from "react-icons/ri";
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import { TextField } from '@mui/material';
import Stack from '@mui/material/Stack';
import { getAResumeAPI, updateResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'




const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight:'80vh',
  overflowY:"auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



const Edit = ({resumeId,onUpdate}) => {
  console.log(resumeId);
  


  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [resumeDetails, setResumeDetails] = useState({
      personalData: {
        name: "",
        jobTitle: "",
        location: "",
        email: "",
        phoneNumber: "",
        github: "",
        linkedIn: "",
        portfolio: ""
      },
  
      education: {
        course: "",
        college: "",
        university: "",
        year: ""
      },
      experience: {
        jobRole: "",
        company: "",
        location: "",
        duration: ""
      },
      skills: [],
      summary: ""
    });

     // to hold the inner skills
      const [inputSkill, setInputSkill] = useState("");

    const getAResume =async()=>{
      const result = await getAResumeAPI(resumeId)
      console.log(result);
      setResumeDetails(result.data)

    }
    console.log(resumeDetails);
    

    const updateResume = async ()=>{
      const result = await updateResumeAPI(resumeId,resumeDetails)
      console.log(result);
      if(result.status == 200){
        Swal.fire({
                title: 'success!',
                text: 'Resume updated successfully',
                icon: 'success',
                confirmButtonText: 'Back'
              });
              handleClose()
              onUpdate(result.data)

      }else{
        Swal.fire({
                title: 'Error',
                text: 'Error',
                icon: 'Erroor',
                confirmButtonText: 'Back'
              });
              handleClose()

      }
    };

    const addSkill = (skill) => {
    console.log(skill);
    if (resumeDetails.skills.includes(skill)) {
      alert("skill already exist...")
    } else {
      // add new skill
      setResumeDetails(data => ({ ...data, skills: [...data.skills, skill] }));
    }

  };

  const handleRemoveSkill = (data) => {
    setResumeDetails({ ...resumeDetails, skills: resumeDetails.skills.filter((item) => item !== data), });
  };

    useEffect(()=>{
      getAResume()

    },[resumeId])

  return (
    <div>
      <Button onClick={handleOpen}><RiFileEditFill className='fs-3' /></Button>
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
            <div>
              <h3>Personal Details</h3>
              <div className='d-flex row p-3'>
                <TextField value={resumeDetails?.personalData?.name} onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,name:e.target.value}})} id="standard-name" label="Name" variant="standard" />
                <TextField value={resumeDetails?.personalData?.jobTitle} onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,jobTitle:e.target.value}})} id="standard-jobtitle" label="Job Title" variant="standard" />
                <TextField value={resumeDetails?.personalData?.location} onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,location:e.target.value}})} id="standard-location" label="Location" variant="standard" />
              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
             <div>
                      <h3>Contact Details</h3>
                      <div className='d-flex row p-3'>
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,email:e.target.value}})} value={resumeDetails?.personalData?.email} id="standard-email" label="Email" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,phoneNumber:e.target.value}})} value={resumeDetails?.personalData?.phoneNumber} id="standard-phone" label="Phone Number" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,github:e.target.value}})} value={resumeDetails?.personalData?.github} id="standard-github" label="Github profile Link" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,linkedIn:e.target.value}})} value={resumeDetails?.personalData?.linkedIn} id="standard-linkdin" label="LinkdIn profile Link" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,portfolio:e.target.value}})} value={resumeDetails?.personalData?.portfolio} id="standard-portfolio" label="Potfolio Link" variant="standard" />
                      </div>
                    </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
                      <h3>Educational Details</h3>
                      <div className='d-flex row p-3'>
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,course:e.target.value}})} value={resumeDetails?.education?.course} id="standard-course" label="Course" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,college:e.target.value}})} value={resumeDetails?.education?.college} id="standard-collage" label="Collage" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,university:e.target.value}})} value={resumeDetails?.education?.university} id="standard-university" label="University" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,year:e.target.value}})} value={resumeDetails?.education?.year} id="standard-year" label="Year of passout" variant="standard" />
                      </div>
                    </div>

          </Typography> 
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
                      <h3>Professional Details</h3>
                      <div className='d-flex row p-3'>
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,jobRole:e.target.value}})} value={resumeDetails?.experience?.jobRole} id="standard-job" label="Job or Intership" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,company:e.target.value}})} value={resumeDetails?.experience?.company} id="standard-company" label="Company Name" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,location:e.target.value}})} value={resumeDetails?.experience?.location} id="standard-joblocation" label="Job Location" variant="standard" />
                        <TextField onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,duration:e.target.value}})} value={resumeDetails?.experience?.duration} id="standard-duration" label="Duration" variant="standard" />
                      </div>
                    </div>
        

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
           <div>
          <h3>Skills</h3>
          <Box sx={{ width: '100%' }}>
            <Stack spacing={2}>
              <TextField onChange={e => setInputSkill(e.target.value)} id="standard-duration" label="Add Skills" variant="standard" />

              <Button onClick={() => addSkill(inputSkill)} sx={{ maxWidth: '40px' }} variant='text'>Add</Button>
            </Stack>
            <div>
              <h5>Selected: </h5>
              {/* <Button variant='outlined' size='small'>React</Button> */}
              {
                resumeDetails?.skills?.length > 0 ? resumeDetails?.skills?.map((item, index) => (
                  <span key={index} className='btn btn-primary me-2'>{item} <button className='btn' onClick={() => handleRemoveSkill(item)}>X</button></span>
                )) : ""
              }
            </div>
          </Box>
        </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
           <div>
                     <h3>Professional Summary</h3>
                     <div className='d-flex row p-3'>
                       <TextField
                       onChange={e=>setResumeDetails({...resumeDetails,summary:e.target.value})}
                       value={resumeDetails?.summary}
                         id="standard-multiline-static"
                         label="Write a Short Summary of Yourself"
                         multiline
                         rows={4}
                         defaultValue="Eg: I am a Passionate Professional Full Stack Developer..."
                         variant="standard"
                       />
                     </div>
                   </div>
          </Typography>          
          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit