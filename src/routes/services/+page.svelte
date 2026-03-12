<script>
  export let data;

  const today = new Date().toISOString().split("T")[0];

  const serviceDiscountActive = (s) => {
    if (!s.discount || s.discount <= 0) return false;
    if (s.discountStart && today < s.discountStart) return false;
    if (s.discountEnd && today > s.discountEnd) return false;
    return true;
  };

  const getDiscount = (s) => {
    if (serviceDiscountActive(s)) {
      return s.discount;
    }

    return data.loyaltyDiscount ?? 0;
  };

  const finalPrice = (price, discount) => {
    if (!discount) return price;
    return (price - (price * discount) / 100).toFixed(2);
  };
</script>

<div class="d-flex align-items-center justify-content-between mb-3">
  <div>
    <h1 class="h3 fw-bold mb-1">Services</h1>
    <div class="text-muted">Choose a service to book an appointment.</div>
  </div>
</div>

<div class="row g-3">
  {#each data.services as s}
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card border-0 shadow-sm h-100 service-card">
        <div class="position-relative">
          <img class="card-img-top service-img" src={s.image} alt={s.name} />

          {#if getDiscount(s) > 0}
            <div class="position-absolute top-0 start-0 m-2 badge text-bg-danger">
              SALE
            </div>
          {/if}
        </div>

        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start">
            <h2 class="h5 fw-semibold mb-2">{s.name}</h2>

            {#if getDiscount(s) > 0}
              <span class="badge text-bg-danger">
                -{getDiscount(s)}%
              </span>
            {/if}
          </div>

          {#if getDiscount(s) > 0}
            <div class="mb-2">
              <span class="text-decoration-line-through text-muted me-2">
                ${s.price}
              </span>
              <span class="fw-bold text-danger">
                ${finalPrice(s.price, getDiscount(s))}
              </span>
            </div>
          {:else}
            <div class="fw-bold mb-2">${s.price}</div>
          {/if}

          <div class="text-muted small mb-3">
            Duration: {s.durationMin} min
          </div>

          <a class="btn btn-salon mt-auto" href={`/booking?serviceId=${s.id}`}>
            Book
          </a>
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  .service-card {
    overflow: hidden;
    border-radius: 1rem;
  }

  .service-img {
    height: 220px;
    object-fit: cover;
  }
</style>