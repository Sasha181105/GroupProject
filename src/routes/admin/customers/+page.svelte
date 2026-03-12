<script>
  export let data;
</script>

<div class="bg-white border rounded-4 shadow-sm p-4">
  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
    <div>
      <h1 class="h4 fw-bold mb-1">Customers</h1>
      <div class="text-muted">
        Manage personal loyalty discounts for selected customers.
      </div>
    </div>

    <div class="text-muted small">
      Total: <b>{data.customers.length}</b>
    </div>
  </div>

  <div class="row g-4">
    {#each data.customers as c}
      <div class="col-12">
        <div class="border rounded-4 p-4">
          <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
            <div>
              <div class="fw-semibold">{c.name}</div>
              <div class="small text-muted">{c.email}</div>
            </div>

            <div>
              {#if c.loyaltyDiscount > 0}
                <span class="badge text-bg-success">
                  Personal discount: {c.loyaltyDiscount}%
                </span>
              {:else}
                <span class="badge text-bg-light border">
                  No personal discount
                </span>
              {/if}
            </div>
          </div>

          <form method="POST" action="?/saveLoyalty" class="row g-3">
            <input type="hidden" name="userId" value={c.id} />

            <div class="col-12 col-md-4">
              <label class="form-label" for={"discount-" + c.id}>Customer discount (%)</label>
              <input
                class="form-control"
                id={"discount-" + c.id}
                type="number"
                name="discount"
                min="0"
                max="100"
                value={c.loyaltyDiscount}
              />
            </div>

            <div class="col-12 col-md-8 d-flex align-items-end gap-2">
              <button class="btn btn-primary" type="submit">
                Save discount
              </button>
            </div>
          </form>

          <form method="POST" action="?/removeLoyalty" class="mt-3">
            <input type="hidden" name="userId" value={c.id} />
            <button class="btn btn-outline-danger" type="submit">
              Remove discount
            </button>
          </form>
        </div>
      </div>
    {/each}
  </div>
</div>