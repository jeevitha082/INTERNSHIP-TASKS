function ProductCard({ name, age, image, stockStatus }) {
  return (
    <article className="product-card">
      <img
        src={image}
        alt={name}
        className="product-card__image"
      />
      <div className="product-card__status">{stockStatus}</div>
      <h2>{name}</h2>
      <p className="product-card__age">Age: {age}</p>
      <button type="button" className="product-card__button">
        View Product
      </button>
    </article>
  )
}

export default ProductCard