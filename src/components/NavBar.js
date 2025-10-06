import React from 'react';
import CartWidget from './CartWidget'; 

const NavBar = () => {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '1em 2em', 
      backgroundColor: '#f8f8f8', 
      borderBottom: '1px solid #eee' 
    }}>
      <div className="logo">
        <h1 style={{ margin: 0, fontSize: '1.8em', color: '#333' }}>
         Tiendas Camilo
        </h1>
      </div>
      <ul style={{ 
        listStyle: 'none', 
        margin: 0, 
        padding: 0, 
        display: 'flex', 
        gap: '20px' 
      }}>
        <li><a href="#inicio" style={{ textDecoration: 'none', color: '#555', fontSize: '1.1em' }}>Inicio</a></li>
        <li><a href="#productos" style={{ textDecoration: 'none', color: '#555', fontSize: '1.1em' }}>Productos</a></li>
        <li><a href="#categorias" style={{ textDecoration: 'none', color: '#555', fontSize: '1.1em' }}>Categorías</a></li>
        <li><a href="#contacto" style={{ textDecoration: 'none', color: '#555', fontSize: '1.1em' }}>Contacto</a></li>
      </ul>
      <CartWidget /> {

      }
    </nav>
  );
};

export default NavBar;