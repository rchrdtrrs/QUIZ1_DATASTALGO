// ClothesScreen.js
import React from "react";
import { Row, Col } from "react-bootstrap";
import Product from "../components/Product";

import products from '../products'; 

function ClothesScreen() {
  return (
    <div style={{ padding: "20px" }}>
      {/* Title reflects the brand name from the Header */}
      <h1>CONCEIT - Shirts & Pants</h1>
      <p>Showcasing our newest collection of Cropped, Polo, and Slim Fit Shirts, plus our versatile Pants line.</p>
      <Row>
        {/* The component can now correctly map over the imported 'products' array */}
        {products.map((product) => (
          <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
            <Product product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default ClothesScreen;