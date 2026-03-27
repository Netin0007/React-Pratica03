import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import Button from "./Button";
import "./ProductCard.css";

export default function ProductCard({ product, detailedView }) {
  const { addItem } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">R$ {product.price}</p>
      
      <div className="card-actions">
        {!detailedView && (
          <Button onClick={() => addItem(product, 1)}>
            Adicionar ao carrinho
          </Button>
        )}
        
        <Link to={`/products/${product.id}`}>
          <Button variant="secondary">Ver detalhes</Button>
        </Link>
      </div>
    </div>
  );
}