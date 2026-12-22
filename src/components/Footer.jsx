
import React from 'react'
import { Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { Form } from 'react-bootstrap'
import Button from 'react-bootstrap/Button'


const Footer = () => {
  
  return (
    <div className=' bg-light'>
      <div className='container p-3'> 
<Row>
        <Col md={4}>
        <h5>Recipe Manager</h5>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusamus nesciunt deleniti voluptate sed, officia eligendi debitis itaque, aperiam, illum dolorum repellat aliquam atque quidem provident dolor totam consequuntur nam! Asperiores.</p>
              </Col>
        <Col md={4}>
        <p>
          <Link className='text-decoration-none' to={'/'}>Landing</Link>
        </p>
        <p>
          <Link  className='text-decoration-none' to={'/dash'}>Dashboard</Link>
        </p>
        <p>
          <Link className='text-decoration-none' to={'/his'}> Watch History </Link>
        </p>
        </Col>
        <Col md={4}>
        <h5>Contact Us</h5>
        <Form>
          <Form.Control type='email' placeholder='enter your email' className='mb-2'></Form.Control>
          <Form.Control type='text' placeholder='enter your message'className='mb-2'></Form.Control>
        </Form>
        <Button variant='primary' >Send</Button>
        </Col>
      </Row>
      </div>
      
    </div>
  )
}

export default Footer

