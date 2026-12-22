import React, { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import Category from "./Category";
import { getCategory, updateCategory } from "../services/allApi";
import Recipes from "./Recipes";
import { toast } from "react-toastify";
import { deleteCategory } from "../services/allApi";
import { Row,Col } from "react-bootstrap";

const CategorySet = ({Cat}) => {
  const [data, setData] = useState([]);

  console.log(data,"category");

  useEffect(() => {
    handleGetcategory();
  }, [Cat]);

  const handleGetcategory = async () => {
    const res = await getCategory();
    if (res.status === 200) {
      setData(res.data);
    }

    console.log(res);
  };
  const handleDragging = (e) => {
    e.preventDefault();
 
  };

  const handleDrop = async (e, item) => {
    const recipe = JSON.parse(e.dataTransfer.getData("recipe"));

    item.recipes.push(recipe);

    const result = await updateCategory(item.id, item);
    if (result.status === 200) {
      toast.success("Added to category");
      handleGetcategory();
    } else {
      toast.error("Failed");
      console.log(result);
    }
  };

 const handleDeleteCat=async(id)=>{
  const result=await deleteCategory(id)
 if (result.status===200){
  toast.success('category Removed Successfully')
  handleGetcategory()
 }
 else{
  toast.error('Deletion Failed')
  console.log(result);
  
 }
  
 }
 return (
  <div className="border shadow p-3 mt-2 mb-3">
    {data.length > 0 ? (
      data.map((item) => (
        <>
          <div
            style={{ borderRadius: "10px" }}
            className="border p-2 mb-3 w-100"
            onDragOver={(e) => handleDragging(e)}
            onDrop={(e) => handleDrop(e, item)}
          >
            <div className="d-flex justify-content-between">
              <h3>{item?.category}</h3>
              <button className="btn" onClick={() => handleDeleteCat(item?.id)}>
                <i
                  className="fa-solid fa-trash fa-beat"
                  style={{ color: "rgb(240, 13, 13)" }}
                ></i>
              </button>
            </div>
          </div>

          {item.recipes?.length > 0 && (
            <Row>
          {item.recipes.map((recipe) => (
            <Col key={recipe.id}>
                  <RecipeCard recipes={recipe} noDelete={true}/>
            </Col>
          
            ))}
            </Row>
          )}
        </>
      ))
    ) : (
      <h2 className="text-center text-danger">No data was found</h2>
    )}
  </div>
)
}
 export default CategorySet;