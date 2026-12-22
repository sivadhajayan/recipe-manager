import React ,{useState} from 'react'
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import CategorySet from './CategorySet';
import { addCategory } from '../services/allApi';
import { toast } from 'react-toastify';

const Category = () => {
    const [show, setShow] = useState(false);
    const [category,setCategory]=useState({
      category:''
    });
  
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleAddcategory=async()=>{
      
      const {category:ctgy} = category
      if(!ctgy){
        toast.warning('please enter category name')
      }
      else{
        const result=await addCategory({...category,recipes:[]})
        if(result.status===201){
          toast.success('category added')
          setCategory({category:''})
        }
        else{
          toast.error('Adding Failed')
          console.log(result);
          handleClose()
          
        }
      }
      
    }
  return (
    <div>
      <Button onClick={handleShow} className='btn btn-success w-100'>
        Add Category
      </Button>
     <Modal show={show} onHide={handleClose} animation={true}>
        <Modal.Header closeButton>
          <Modal.Title>Add your Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>

           <Form.Control onChange={(e)=>setCategory({...category, category:e.target.value})} type='text' placeholder='Enter category Name 'className='mb-3'></Form.Control> 
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success" onClick={handleAddcategory}>
          Add
          </Button>
        </Modal.Footer>
      </Modal>

      <CategorySet Cat={category}/>

    </div>
  )
}

export default Category