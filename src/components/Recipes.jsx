import React, { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import { Row, Col } from "react-bootstrap";
import { getRecipes } from "../services/allApi";

const Recipes = ({ refresh }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, [refresh]);

  const getData = async () => {
    const res = await getRecipes();
    if (res.status === 200) {
      setData(res.data);
    } else {
    }
  };
  return (
    <div>
      <h4>All Recipes</h4>
      <Row>
        {data.length > 0 ? (
          data.map((item) => (
            <Col md={6}>
              <RecipeCard recipes={item} getData={getData} />
            </Col>
          ))
        ) : (
          <h2 className="text-center text-danger">No Data was Found</h2>
        )}
      </Row>
    </div>
  );
};

export default Recipes;
