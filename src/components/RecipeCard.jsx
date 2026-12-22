import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import { deleteRecipes } from "../services/allApi";
import { toast } from "react-toastify";
import { addHistory } from "../services/allApi";

const RecipeCard = ({ recipes, getData ,noDelete}) => {
  console.log(recipes);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = async () => {
    setShow(true);
    const data = {
      rid: recipes?.id,
      recipe: recipes.title,
      url: recipes?.videoUrl,
      date: new Date(),
    };

    const res = await addHistory(data);
  };

  const handleDeleteRecipes = async (id) => {
    const res = await deleteRecipes(id);
    console.log(res);

    if (res.status === 200) {
      toast.success("Recipe deleted Successfully");
      getData();
    } else {
      toast.error("Deletion Failed");
    }
  };

  const handleDrag = (e) => {
    e.setData("recipe", JSON.stringify(recipes));
  };

  return (
    <div>
      <>
        <Card
          className="shadow mb-2" 
          style={{ width: "100%", height:"100%"}}
          draggable
          onDragStart={(e) => handleDrag(e.dataTransfer)}
        >
          <Card.Img
            onClick={handleShow}
            className="img-fluid"
            style={{ height: "200px", objectFit: "cover" }}
            variant="top"
            src={recipes?.imageUrl || recipes?.imageurl}
          />

          <Card.Body style={{ height: "90px" }}>
            <Card.Title>{recipes?.title}</Card.Title>
            {
               !noDelete &&
             <i
              onClick={() => handleDeleteRecipes(recipes?.id)}
              className="fa-solid fa-trash fa-beat"
              style={{ color: "rgb(240, 13, 13)" }}
            ></i>
            }
            
          </Card.Body>
        </Card>

        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>{recipes?.title}</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <iframe
              className="p-3"
              width="100%"
              height="300"
              src={recipes?.videoUrl}
              allowFullScreen
            ></iframe>
          </Modal.Body>
          <Modal.Footer></Modal.Footer>
        </Modal>
      </>
    </div>
  );
};

export default RecipeCard;
