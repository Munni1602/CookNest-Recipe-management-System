import React, { useState } from "react";
import { Nav, Navbar, Container, } from "react-bootstrap";
import { Link } from "react-router-dom";
import Modal from "./Modal";
import InputForm from "./InputForm";
import { useEffect } from "react";
import './Navbar.css';

export default function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  let token = localStorage.getItem("token")
  const [isLogin, setIsLogin] = useState(token ? false : true)
  let user = JSON.parse(localStorage.getItem("user"))

  useEffect(() => {
    setIsLogin(token ? false : true)
  }, [token])

  const checkLogin = () => {
    if (token) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
 

      
      setIsLogin(true)
    }
    else {
      setIsOpen(true)
    }

  };

  return (
    <>
    <Navbar bg="light" expand="lg">
      <Container>
      <Navbar.Brand as={Link} to="/">
  <img
    src="/recipe.jpeg"
    alt="Cooknest Logo"
    style={{ height: "40px", marginRight: "10px" }}   
  />
    </Navbar.Brand>
          <Navbar.Brand href="/">Cooknest</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto" style={{ marginLeft: "70%" }}>
              <Nav.Link as={Link} to="/" style={{ color: "black" }}>Home</Nav.Link>
              <Nav.Link as={Link} to={!isLogin ? "/myRecipe" : "/"} onClick={() => isLogin && setIsOpen(true)} style={{ color: "black" }}>My Recipes</Nav.Link>
              <Nav.Link as={Link} to={!isLogin ? "/favRecipe" : "/"} onClick={() => isLogin && setIsOpen(true)} style={{ color: "black" }}>Favourite</Nav.Link>
              <Nav.Link style={{ color: "black" }} onClick={checkLogin}>{(isLogin) ? "Login" : "Logout"}{user?.email ? `(${user?.email})` : ""}</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {isOpen && <Modal closeModal={() => setIsOpen(false)} ><InputForm setIsOpen={() => setIsOpen(false)} /></Modal>}
    </>
  );
}
