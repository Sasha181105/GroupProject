<script>
  import { basket } from "$lib/stores/basket";
  import { page } from "$app/stores";
  import { browser } from "$app/environment";

  $: items = browser ? $basket : ($page.data.cartItems ?? []);
  $: totalCount = basket.getTotalItems(items);
  $: totalPrice = basket.getTotalPrice(items);
</script>

<div class="cart-page">
  <div class="cart-header">
    <div>
      <h1 class="cart-title">Your Cart</h1>
      <p class="cart-subtitle">
        Review your selected products before checkout.
      </p>
    </div>
  </div>

  {#if items.length === 0}
    <div class="empty-cart">
      <h2 class="empty-title">Your cart is empty</h2>
      <p class="empty-text">
        Add products to your cart and they will appear here.
      </p>

      <a href="/products" class="empty-btn">
        Go to products
      </a>
    </div>
  {:else}
    <div class="cart-layout">
      <div class="cart-items">
        {#each items as item}
          <div class="cart-card">
            <div class="cart-image-wrap">
              <img class="cart-image" src={item.image} alt={item.name} />
            </div>

            <div class="cart-content">
              <div class="cart-category">{item.category}</div>
              <h2 class="cart-name">{item.name}</h2>
              <div class="cart-price">${item.price}</div>

              <div class="cart-controls">
                <button
                  type="button"
                  class="qty-btn"
                  on:click={() => basket.decrease(item.id)}
                >
                  −
                </button>

                <span class="qty-value">{item.quantity}</span>

                <button
                  type="button"
                  class="qty-btn"
                  on:click={() => basket.increase(item.id)}
                >
                  +
                </button>
              </div>
            </div>

            <div class="cart-side">
              <div class="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button
                type="button"
                class="remove-btn"
                on:click={() => basket.remove(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        {/each}
      </div>

      <div class="summary-card">
        <h2 class="summary-title">Order Summary</h2>

        <div class="summary-row">
          <span>Items</span>
          <span>{totalCount}</span>
        </div>

        <div class="summary-row total-row">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        <button type="button" class="checkout-btn">
          Proceed to checkout
        </button>

        <button type="button" class="clear-btn" on:click={() => basket.clear()}>
          Clear cart
        </button>
      </div>
    </div>
  {/if}
</div>

<style>
  .cart-page {
    padding-top: 0.5rem;
  }

  .cart-header {
    margin-bottom: 1.5rem;
  }

  .cart-title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.4rem;
    color: #1f1a1a;
  }

  .cart-subtitle {
    color: #7a6a6a;
    margin-bottom: 0;
    font-size: 1rem;
  }

  .cart-layout {
    display: grid;
    grid-template-columns: minmax(0, 2fr) 360px;
    gap: 1.5rem;
    align-items: start;
  }

  .cart-items {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .cart-card {
    background: #fff;
    border-radius: 1.25rem;
    box-shadow: 0 6px 22px rgba(38, 24, 24, 0.08);
    padding: 1rem;
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr) auto;
    gap: 1rem;
    align-items: center;
  }

  .cart-image-wrap {
    width: 120px;
    height: 120px;
    background: #faf7f7;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem;
  }

  .cart-image {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .cart-category {
    font-size: 0.82rem;
    color: #9b8686;
    margin-bottom: 0.35rem;
  }

  .cart-name {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 0.45rem;
    color: #201919;
  }

  .cart-price {
    font-size: 1rem;
    color: #6f6161;
    margin-bottom: 0.85rem;
  }

  .cart-controls {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: #faf7f7;
    border-radius: 999px;
    padding: 0.35rem 0.75rem;
  }

  .qty-btn {
    border: none;
    background: #f1dfdf;
    color: #6f4f4f;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    font-size: 1.1rem;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .qty-btn:hover {
    background: #e8d0d0;
  }

  .qty-value {
    min-width: 20px;
    text-align: center;
    font-weight: 600;
    color: #201919;
  }

  .cart-side {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.75rem;
  }

  .cart-item-total {
    font-size: 1.3rem;
    font-weight: 700;
    color: #201919;
  }

  .remove-btn {
    border: none;
    background: transparent;
    color: #b98080;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
  }

  .remove-btn:hover {
    color: #a96f6f;
  }

  .summary-card {
    background: #fff;
    border-radius: 1.25rem;
    box-shadow: 0 6px 22px rgba(38, 24, 24, 0.08);
    padding: 1.5rem;
    position: sticky;
    top: 1rem;
  }

  .summary-title {
    font-size: 1.35rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    color: #201919;
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.9rem;
    color: #6f6161;
    font-size: 1rem;
  }

  .total-row {
    font-weight: 700;
    color: #201919;
    font-size: 1.1rem;
    padding-top: 0.4rem;
    border-top: 1px solid #eee2e2;
  }

  .checkout-btn {
    width: 100%;
    border: none;
    background: #b98080;
    color: white;
    border-radius: 999px;
    padding: 0.9rem 1.2rem;
    font-weight: 600;
    margin-top: 1rem;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .checkout-btn:hover {
    background: #a96f6f;
  }

  .clear-btn {
    width: 100%;
    margin-top: 0.75rem;
    border: 1px solid #dccaca;
    background: #fff;
    color: #7c5e5e;
    border-radius: 999px;
    padding: 0.9rem 1.2rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .clear-btn:hover {
    background: #f7eeee;
  }

  .empty-cart {
    background: #fff;
    border-radius: 1.25rem;
    box-shadow: 0 6px 22px rgba(38, 24, 24, 0.08);
    padding: 2rem;
    text-align: center;
  }

  .empty-title {
    font-size: 1.7rem;
    font-weight: 700;
    margin-bottom: 0.6rem;
    color: #201919;
  }

  .empty-text {
    color: #7a6a6a;
    margin-bottom: 1.25rem;
    font-size: 1rem;
  }

  .empty-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    background: #b98080;
    color: white;
    border-radius: 999px;
    padding: 0.85rem 1.3rem;
    font-weight: 600;
  }

  .empty-btn:hover {
    background: #a96f6f;
    color: white;
  }

  @media (max-width: 992px) {
    .cart-layout {
      grid-template-columns: 1fr;
    }

    .summary-card {
      position: static;
    }
  }

  @media (max-width: 768px) {
    .cart-card {
      grid-template-columns: 1fr;
    }

    .cart-image-wrap {
      width: 100%;
      height: 220px;
    }

    .cart-side {
      align-items: flex-start;
    }
  }
</style>
