import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { FaTrash } from "react-icons/fa";
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs';
import {  Stack } from '@mui/material';


const History1 = () => {
  const [history, setHistory] = useState([])

  const getHistory = async () => {
    const result = await getHistoryAPI()
    console.log(result);
    setHistory(result.data)

  };
  console.log(history);

  const deleteHistory = async(id)=>{
    try{const result = await deleteHistoryAPI(id)
    console.log(result);
    getHistory()
  }
  catch(err){
    console.log(err);
  }

  }

  useEffect(() => {
    getHistory()
  }, [])

  return (
    <div>
      <Typography variant="h5" align="center" my={3}>
        Resume Downloaded History
      </Typography>
      
  <Stack direction={"row"}>
          {history.length > 0 ? (
            history.map((item) => (
              <Paper elevation={7} className='text-center' sx={{ width: 400, p: 5, m: 3 }}>
    
                <Typography align="center" color="#eb0a20ff" className='text-end' onClick={()=>deleteHistory(item?.id)} >
                  < FaTrash />
                </Typography>
                <Typography variant="h4" align='center' component='h2'>
                  {item?.personalData?.name}
                </Typography>
                <Typography variant="subtitle1" align='center' color='#00b0ff'>
                  {item?.experience?.jobRole}
                </Typography>
                <Typography variant="body1" align='center' >
                  {item?.personalData?.email} | {item?.personalData?.phoneNumber} | {item?.personalData?.location}
                </Typography>
    
    
    
              </Paper>
    
            ))
    
           ) : (
            <p>No History....</p>
          )}
  </Stack>
      


    </div>
  );
};

export default History1