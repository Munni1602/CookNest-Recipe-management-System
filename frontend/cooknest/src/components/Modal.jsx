import React from "react";
import './InputForm.css';

export default function Modal({ children, closeModal }) {
  return (
    <div className= "backdrop" style={{
      position: 'fixed',
      top: '10%',
      left: '30%',
      width: '40%',
      padding: '20px',
      borderBlockColor:'bisque',
      border: '1px ',
      zIndex: 1000,
      gap:'2px'
    }}>
      {children}
     
    </div>
  );
}
