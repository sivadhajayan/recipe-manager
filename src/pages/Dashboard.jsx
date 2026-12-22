import React, { useState } from "react";
import Add from "../components/Add";
import Category from "../components/Category";
import Recipes from "../components/Recipes";
import { Row, Col } from "react-bootstrap";

const Dashboard = () => {
  const [data, setData] = useState({});
  const [view, setView] = useState(localStorage.getItem("view") || "recipes")

  console.log(view);

  const handleChangeView = (view) => {
    setView(view);

    localStorage.setItem("view",view)
  };
  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-center">
        <div className="position-relative d-flex">
          <button
            className="me-3 btn btn-info"
            onClick={() => handleChangeView("recipes")}
          >
            Recipes
          </button>
          <button
            className="me-3 btn btn-success"
            onClick={() => handleChangeView("category")}
          >
            Category
          </button>
        </div>
      </div>
      <Row>
        <Col md={2}>
          <Add setData={setData} />
        </Col>
        {view === "category" && (
          <>
            <Col md={3}>
              <Recipes refresh={data} />
            </Col>
            <Col md={7}>
              <Category />
            </Col>
          </>
        )}

        {view === "recipes" && (
          <>
            <Col md={7}>
              <Recipes refresh={data} />
            </Col>
            <Col md={3}>
              <Category />
            </Col>
          </>
        )}
      </Row>
    </div>
  );
};

export default Dashboard;
