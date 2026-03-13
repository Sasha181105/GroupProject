<script>
  export let data;

  let selectedCategory = "All";

  $: filteredProducts =
    selectedCategory === "All"
      ? data.products
      : data.products.filter((p) => p.category === selectedCategory);
</script>

<div class="products-page">
  <div class="products-header">
    <div>
      <h1 class="products-title">Our Products</h1>
      <p class="products-subtitle">
        Salon-quality essentials for hair care, styling and treatment.
      </p>
    </div>
  </div>

  <div class="categories-row">
    {#each data.categories as category}
      <button
        type="button"
        class:selected={selectedCategory === category}
        class="category-pill"
        on:click={() => (selectedCategory = category)}
      >
        {category}
      </button>
    {/each}
  </div>

  <div class="row g-4">
    {#each filteredProducts as product}
      <div class="col-12 col-md-6 col-lg-4">
        <a class="product-link" href={`/products/${product.slug}`}>
          <div class="product-card">
            <div class="product-image-wrap">
              <img class="product-img" src={product.image} alt={product.name} />
            </div>

            <div class="product-body">
              <div class="product-category">{product.category}</div>
              <h2 class="product-name">{product.name}</h2>
              <p class="product-description">{product.description}</p>

              <div class="product-footer">
                <div class="product-price">${product.price}</div>
                <span class="product-btn">
                  View product
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .products-page {
    padding-top: 0.5rem;
  }

  .products-header {
    margin-bottom: 1.5rem;
  }

  .products-title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.4rem;
    color: #1f1a1a;
  }

  .products-subtitle {
    color: #7a6a6a;
    margin-bottom: 0;
    font-size: 1rem;
  }

  .categories-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 2rem;
  }

  .category-pill {
    border: 1px solid #dccaca;
    background: #fff;
    color: #7c5e5e;
    border-radius: 999px;
    padding: 0.6rem 1.1rem;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  .category-pill:hover {
    background: #f7eeee;
  }

  .category-pill.selected {
    background: #b98080;
    color: white;
    border-color: #b98080;
  }

  .product-link {
    text-decoration: none;
    color: inherit;
    display: block;
  }

  .product-card {
    background: #fff;
    border-radius: 1.25rem;
    overflow: hidden;
    box-shadow: 0 6px 22px rgba(38, 24, 24, 0.08);
    height: 100%;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(38, 24, 24, 0.12);
  }

  .product-image-wrap {
    height: 260px;
    background: #faf7f7;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.25rem;
  }

  .product-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .product-body {
    padding: 1.25rem;
  }

  .product-category {
    font-size: 0.82rem;
    color: #9b8686;
    margin-bottom: 0.4rem;
  }

  .product-name {
    font-size: 1.55rem;
    font-weight: 700;
    margin-bottom: 0.55rem;
    color: #201919;
  }

  .product-description {
    font-size: 0.95rem;
    color: #6f6161;
    line-height: 1.5;
    min-height: 48px;
    margin-bottom: 1rem;
  }

  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .product-price {
    font-size: 1.55rem;
    font-weight: 700;
    color: #201919;
  }

  .product-btn {
    border: none;
    background: #b98080;
    color: white;
    border-radius: 999px;
    padding: 0.75rem 1.2rem;
    font-weight: 600;
    transition: background 0.2s ease;
    white-space: nowrap;
  }

  .product-card:hover .product-btn {
    background: #a96f6f;
  }
</style>