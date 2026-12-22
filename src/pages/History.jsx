import React,{useState,useEffect} from 'react'
import Table from 'react-bootstrap/Table'
import Button from 'react-bootstrap/Button'
import { getHistory } from '../services/allApi'

const History = () => {

    const [data,setData]= useState([])

    useEffect(()=>{
        handleGetHistory()
    },[])

    const handleGetHistory=async()=>{


        const res=await getHistory()
        if (res.status===200){
            setData(res.data)
        }
        else{
            console.log(res);
            
        }
        
    }
  return (
    <div className='container mt-3'>
        <h3>Watch History</h3>
        {
            data.length>0 ?
              <Table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Video Url</th>
                    <th>Date and Time</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                     data.map(item=>(
                             <tr>
                    <td>{item?.rid}</td>
                    <td>{item?.recipe}</td>
                    <td>{item?.url}</td>
                    <td>{new Date(item?.date).toLocaleString( )}</td>
                    <td>
                        <Button className='btn btn-danger'>Delete</Button>
                    </td>
                </tr>
                     ))
                }
              
            </tbody>
        </Table>
        :
        <h1 className='text-danger text-center'>No History was found</h1>
   }
    </div>
  )
}

export default History
