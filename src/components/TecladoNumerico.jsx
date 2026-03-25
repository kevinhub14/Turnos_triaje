import React from 'react';
import './TecladoNumerico.css';

function TecladoNumerico({ alPresionarNumero, alBorrar, alImprimir }) {
  const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="teclado-contenedor">
      <div className="teclado-grid">
        {numeros.map((num) => (
          <button 
            key={num} 
            className="tecla-btn" 
            onClick={() => alPresionarNumero(num.toString())}
          >
            {num}
          </button>
        ))}
        {}
        <button 
          className="tecla-btn tecla-0" 
          onClick={() => alPresionarNumero("0")}
        >
          0
        </button>
        <button 
          className="tecla-btn tecla-borrar" 
          onClick={alBorrar}
        >
          {}
          &#9003;
        </button>
      </div>
      
      <button className="btn-imprimir" onClick={alImprimir}>
        <span className="print-icon">&#128422;</span> IMPRIMIR
      </button>
    </div>
  );
}

export default TecladoNumerico;