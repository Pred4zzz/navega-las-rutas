import React from 'react';

function ItemListContainer({ greeting }) {
  return (
    <section className="container mt-5">
      <h1>{greeting}</h1>
      {/* Aquí irá el catálogo de productos */}
    </section>
  );
}

export default ItemListContainer;
