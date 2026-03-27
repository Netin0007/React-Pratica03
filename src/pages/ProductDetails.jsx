import { useParams, Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import "./ProductDetails.css";

// Recebendo os produtos mockados via props para focar apenas na tela
export default function ProductDetails({ products }) {
  const { id } = useParams();
  const { addItem } = useCart();

  // Encontra o produto na lista local (já que não estamos usando API)
  const product = products?.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2>Produto não encontrado.</h2>;
  }

  return (
    <div className="product-details">
      <ProductCard product={product} detailedView={true} />
      
      <div className="details-actions">
        {/* O onClick precisa ter essa arrow function () => para não executar sozinho */}
        <Button onClick={() => addItem(product, 1)}>Comprar</Button>
        <Link to="/">
          <Button className="btn-secondary">Voltar ao Início</Button>
        </Link>
      </div>
    </div>
  );
}