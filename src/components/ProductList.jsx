export function ProductList({ products }) {
  // Om listan är tom visar vi ett meddelande direkt
  if (products.length === 0) {
    return <p className="warning">No products found.</p>;
  }

  return (
    <ul>
      {products.map((product, index) => (
        <li key={index}>{product}</li>
      ))}
    </ul>
  );
}
