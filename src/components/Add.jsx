import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { addvideoApi } from '../services/allApi';
import { toast } from 'react-toastify';

const Add = ({setData}) => {
     const [show, setShow] = useState(false);
     const [video,setVideo] = useState({
      title:"",
      imageUrl:"",
      videoUrl:""
     })
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleAdd=async()=>{
   const {title,imageUrl,videoUrl} = video

   if(!title|| !imageUrl || !videoUrl){
   toast.warning('Enter valid inputs')
   }
   else{
    const watchUrl=video.videoUrl 
    const url=watchUrl.split('v=')[1]
    const embedUrl=`https://www.youtube.com/embed/${url}?si=ElmxgYRnrHV2MZzi`
    video.videoUrl=embedUrl
    const result= await addvideoApi(video)
      if(result.status===201){
       toast.success('video uploaded successfully')
        setVideo({title:'',imageUrl:'',videoUrl:''})
        setData(result.data)
        handleClose( )
       
        
      }
      else{
        toast.error('uploading Failed')
        console.log(result);
        
      }
   }
  }


return (
<>
   <Button variant="primary" onClick={handleShow}>
      Add Recipe
      </Button> 

      <Modal show={show} onHide={handleClose} animation={true}>
        <Modal.Header closeButton>
          <Modal.Title>Upload your Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>

           <Form.Control onChange={(e)=>setVideo({...video,title:e.target.value})}  type='text' placeholder='Enter Video title 'className='mb-3'></Form.Control> 
           <Form.Control onChange={(e)=>setVideo({...video,imageUrl:e.target.value})} type='text' placeholder='Paste your image url'className='mb-3'></Form.Control> 
           <Form.Control onChange={(e)=>setVideo({...video,videoUrl:e.target.value})}  type='text' placeholder='Video url 'className='mb-3'></Form.Control> 
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
           Upload 
          </Button>
        </Modal.Footer>
      </Modal>
  </>
)
}
export default Add
