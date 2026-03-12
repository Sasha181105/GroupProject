<script>
  export let data;

  const services = data?.services ?? [];
  const activePromotions = services.filter((s) => s.discount > 0);

  const formatDate = (date) => {
    if (!date) return "";

    const d = new Date(date);

    return d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };
</script>

<div class="bg-white border rounded-4 shadow-sm p-4">
  <div class="d-flex align-items-start justify-content-between flex-wrap gap-2">
    <div>
      <h1 class="h4 fw-bold mb-1">Promotions</h1>
      <div class="text-muted">
        Create, manage and remove discounts for salon services.
      </div>
    </div>

    <span class="badge text-bg-warning border">Admin</span>
  </div>

  <hr class="my-4" />

  <form method="POST" action="?/savePromotion">
    <div class="row g-3 mb-4">
      <div class="col-12 col-md-6">
        <label class="form-label">Service</label>
        <select class="form-select" name="serviceId" required>
          <option value="">Select service</option>
          {#each services as service}
            <option value={service.id}>{service.name}</option>
          {/each}
        </select>
      </div>

      <div class="col-12 col-md-6">
        <label class="form-label">Discount (%)</label>
        <input
          type="number"
          class="form-control"
          name="discount"
          placeholder="Example: 20"
          min="0"
          max="100"
          required
        />
      </div>

      <div class="col-12 col-md-6">
        <label class="form-label">Start date</label>
        <input type="date" class="form-control" name="startDate" required />
      </div>

      <div class="col-12 col-md-6">
        <label class="form-label">End date</label>
        <input type="date" class="form-control" name="endDate" required />
      </div>

      <div class="col-12">
        <button class="btn btn-outline-primary" type="submit">
          Save promotion
        </button>
      </div>
    </div>
  </form>

  <hr class="my-4" />

  <div>
    <h2 class="h5 fw-bold mb-3">Active promotions</h2>

    {#if activePromotions.length > 0}
      <div class="row g-3">
        {#each activePromotions as service}
          <div class="col-12 col-md-6">
            <div class="border rounded-4 p-3 h-100">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <div class="fw-semibold">{service.name}</div>
                  <div class="small text-muted">
                    {formatDate(service.discountStart)} → {formatDate(service.discountEnd)}
                  </div>
                </div>

                <span class="badge text-bg-danger">-{service.discount}%</span>
              </div>

              <form method="POST" action="?/removePromotion">
                <input type="hidden" name="serviceId" value={service.id} />
                <button class="btn btn-sm btn-outline-danger mt-2" type="submit">
                  Remove
                </button>
              </form>
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div class="text-muted">No active promotions yet.</div>
    {/if}
  </div>
</div>