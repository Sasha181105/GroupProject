<script>
  export let data;
</script>

<div class="bg-white border rounded-4 shadow-sm p-4">
  <div class="d-flex align-items-start justify-content-between flex-wrap gap-2">
    <div>
      <h1 class="h4 fw-bold mb-1">Manage services</h1>
      <div class="text-muted">
        Create, edit, delete services and manage discounts.
      </div>
    </div>

    <span class="badge text-bg-warning border">Admin</span>
  </div>

  <hr class="my-4" />

  <h2 class="h5 fw-bold mb-3">Add new service</h2>

  <form method="POST" action="?/create" class="row g-3 mb-5">
    <div class="col-12 col-md-6">
      <label class="form-label">Name</label>
      <input class="form-control" name="name" required />
    </div>

    <div class="col-12 col-md-3">
      <label class="form-label">Duration (min)</label>
      <input class="form-control" name="durationMin" type="number" min="1" required />
    </div>

    <div class="col-12 col-md-3">
      <label class="form-label">Price</label>
      <input class="form-control" name="price" type="number" min="0" required />
    </div>

    <div class="col-12">
      <label class="form-label">Image</label>
      <input class="form-control" name="image" placeholder="/images/example.jpg" />
    </div>

    <div class="col-12">
      <label class="form-label">Description</label>
      <textarea class="form-control" name="description" rows="3"></textarea>
    </div>

    <div class="col-12 col-md-4">
      <label class="form-label">Discount (%)</label>
      <input class="form-control" name="discount" type="number" min="0" max="100" value="0" />
    </div>

    <div class="col-12 col-md-4">
      <label class="form-label">Discount start</label>
      <input class="form-control" name="discountStart" type="date" />
    </div>

    <div class="col-12 col-md-4">
      <label class="form-label">Discount end</label>
      <input class="form-control" name="discountEnd" type="date" />
    </div>

    <div class="col-12">
      <button class="btn btn-primary" type="submit">Create service</button>
    </div>
  </form>

  <hr class="my-4" />

  <h2 class="h5 fw-bold mb-3">Existing services</h2>

  <div class="row g-4">
    {#each data.services as s}
      <div class="col-12">
        <div class="border rounded-4 p-4">
          <form method="POST" action="?/update" class="row g-3">
            <input type="hidden" name="id" value={s.id} />

            <div class="col-12 col-md-6">
              <label class="form-label">Name</label>
              <input class="form-control" name="name" value={s.name} required />
            </div>

            <div class="col-12 col-md-3">
              <label class="form-label">Duration (min)</label>
              <input
                class="form-control"
                name="durationMin"
                type="number"
                min="1"
                value={s.durationMin}
                required
              />
            </div>

            <div class="col-12 col-md-3">
              <label class="form-label">Price</label>
              <input
                class="form-control"
                name="price"
                type="number"
                min="0"
                value={s.price}
                required
              />
            </div>

            <div class="col-12">
              <label class="form-label">Image</label>
              <input class="form-control" name="image" value={s.image} />
            </div>

            <div class="col-12">
              <label class="form-label">Description</label>
              <textarea class="form-control" name="description" rows="3">{s.description}</textarea>
            </div>

            <div class="col-12 col-md-4">
              <label class="form-label">Discount (%)</label>
              <input
                class="form-control"
                name="discount"
                type="number"
                min="0"
                max="100"
                value={s.discount}
              />
            </div>

            <div class="col-12 col-md-4">
              <label class="form-label">Discount start</label>
              <input
                class="form-control"
                name="discountStart"
                type="date"
                value={s.discountStart}
              />
            </div>

            <div class="col-12 col-md-4">
              <label class="form-label">Discount end</label>
              <input
                class="form-control"
                name="discountEnd"
                type="date"
                value={s.discountEnd}
              />
            </div>

            <div class="col-12">
              <button class="btn btn-primary" type="submit">Save changes</button>
            </div>
          </form>

          <div class="d-flex flex-wrap gap-2 mt-3">
            <form method="POST" action="?/removeDiscount">
              <input type="hidden" name="id" value={s.id} />
              <button class="btn btn-outline-warning" type="submit">Remove discount</button>
            </form>

            <form method="POST" action="?/remove">
              <input type="hidden" name="id" value={s.id} />
              <button class="btn btn-outline-danger" type="submit">Delete service</button>
            </form>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>