<script>
  import { basket } from "$lib/stores/basket";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";

  export let data;

  async function addToCart() {
    if (!$page.data.user) {
      await goto("/auth/login");
      return;
    }

    if ($page.data.user.role === "admin") {
      return;
    }

    await basket.add(data.product);
  }
</script>

<div class="product-details-page">
  <div class="row g-5 align-items-start">
    <div class="col-12 col-lg-6">
      <div class="product-image-box">
        <img
          class="product-main-image"
          src={data.product.image}
          alt={data.product.name}
        />
      </div>
    </div>

    <div class="col-12 col-lg-6">
      <div class="product-info">
        <div class="product-category">{data.product.category}</div>
        <h1 class="product-title">{data.product.name}</h1>
        <p class="product-description">{data.product.description}</p>

        <div class="product-price">${data.product.price}</div>

        <p class="product-details-text">{data.product.details}</p>

        <div class="product-actions">
          {#if $page.data.user?.role !== "admin"}
            <button class="product-action-btn" type="button" on:click={addToCart}>
              Add to cart
            </button>
          {/if}

          <a class="product-secondary-btn" href="/products">
            Back to products
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .product-details-page {
    padding-top: 1rem;
  }

  .product-image-box {
    background: #faf7f7;
    border-radius: 1.5rem;
    padding: 2rem;
    min-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 22px rgba(38, 24, 24, 0.08);
  }

  .product-main-image {
    max-width: 100%;
    max-height: 420px;
    object-fit: contain;
  }

  .product-info {
    padding-top: 0.5rem;
  }

  .product-category {
    color: #9b8686;
    font-size: 0.9rem;
    margin-bottom: 0.6rem;
  }

  .product-title {
    font-size: 2.4rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: #201919;
  }

  .product-description {
    color: #6f6161;
    font-size: 1.05rem;
    margin-bottom: 1rem;
  }

  .product-price {
    font-size: 2rem;
    font-weight: 700;
    color: #201919;
    margin-bottom: 1.25rem;
  }

  .product-details-text {
    color: #5f5454;
    line-height: 1.7;
    font-size: 1rem;
  }

  .product-actions {
    display: flex;
    gap: 0.9rem;
    flex-wrap: wrap;
    margin-top: 1.75rem;
  }

  .product-action-btn {
    border: none;
    background: #b98080;
    color: white;
    border-radius: 999px;
    padding: 0.9rem 1.5rem;
    font-weight: 600;
    transition: background 0.2s ease;
  }

  .product-action-btn:hover {
    background: #a96f6f;
  }

  .product-secondary-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #d9c8c8;
    color: #7c5e5e;
    text-decoration: none;
    border-radius: 999px;
    padding: 0.9rem 1.5rem;
    font-weight: 600;
    background: white;
  }

  .product-secondary-btn:hover {
    background: #f7eeee;
  }
</style>
