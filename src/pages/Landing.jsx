import React from 'react'
import {Row,Col,Button,Card} from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

const Landing = () => {

  const nav=useNavigate()

  return ( 
    <div className='container py-5' id='landing'>
        <Row>
            <Col md={6}>
            <h1>Recipe Manager</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto, minus dolor, excepturi tempora atque voluptas beatae temporibus aliquam delectus doloremque quam neque itaque vitae quod recusandae molestias facere eaque eos!</p>
            <Button onClick={()=>nav("/dash")} className='btn btn-primary' >Let's Go</Button>
            </Col>
             <Col md={6}>
            <img className='img-fluid' style={{borderRadius:'10px'}}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRseIz8euYM4koK_iFlIsUzbk28HJzchitot5Etcbg6wA&s=10"
                alt="Homemade Crepes"
                
            />
             </Col>
        </Row>

      
<h3 className='text-center my-4'>Features</h3>

<Row>
  <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu5YPo2yf1SW5yqcp6Z5liA4rO7OcebCMi1w6nj9TG7Q&s=10" />
      <Card.Body>
        <Card.Title>Simple Upload</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIVvex-NKBiR2vhvo4U5HNuIa9axIllaXGj4KgL0FWFQ&s=10" />
      <Card.Body>
        <Card.Title>Watch Recipes</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
  </Col>

  <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzwJpiuz2qV0HQVdGivmeWV83ncZ-c-GA9TM5m5hdXTQ&s=10" />
      <Card.Body>
        <Card.Title> Categorize Recipes</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
  </Col>
</Row>

            
    </div>
  )
}

export default Landing
