<script>
  export let data;

  let name = "";
  let durationMin = 60;
  let price = 0;
  let image = "";
  let description = "";

  const reset = () => {
    name = "";
    durationMin = 60;
    price = 0;
    image = "";
    description = "";
  };
</script>

<div class="bg-white border rounded-4 shadow-sm p-4">
  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
    <div>
      <h1 class="h4 fw-bold mb-1">Manage services</h1>
      <div class="text-muted">Add new services and edit existing ones.</div>
    </div>
    <div class="text-muted small">Total: <b>{data.services.length}</b></div>
  </div>

  <!-- CREATE -->
  <div class="border rounded-4 p-3 mb-4">
    <div class="fw-semibold mb-2">Add new service</div>

    <form method="POST" action="?/create" class="row g-3" on:submit={() => setTimeout(reset, 50)}>
      <div class="col-12 col-md-6">
        <label class="form-label">Name</label>
        <input class="form-control" name="name" bind:value={name} placeholder="e.g. Haircut" required />
      </div>

      <div class="col-6 col-md-3">
        <label class="form-label">Duration (min)</label>
        <input class="form-control" name="durationMin" type="number" min="1" bind:value={durationMin} required />
      </div>

      <div class="col-6 col-md-3">
        <label class="form-label">Price ($)</label>
        <input class="form-control" name="price" type="number" min="0" bind:value={price} required />
      </div>

      <div class="col-12">
        <label class="form-label">Image URL (optional)</label>
        <input class="form-control" name="image" bind:value={image} placeholder="/images/haircut.jpg" />
      </div>

      <div class="col-12">
        <label class="form-label">Description (optional)</label>
        <textarea class="form-control" name="description" rows="3" bind:value={description} />
      </div>

      <div class="col-12 d-flex gap-2">
        <button class="btn btn-salon" type="submit">Add service</button>
        <button class="btn btn-outline-salon" type="button" on:click={reset}>Clear</button>
      </div>
    </form>
  </div>

  <!-- LIST -->
  {#if data.services.length === 0}
    <div class="text-muted">No services yet.</div>
  {:else}
    <div class="row g-3">
      {#each data.services as s (s.id)}
        <div class="col-12">
          <div class="border rounded-4 p-3">
            <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
              <div>
                <div class="fw-bold">{s.name}</div>
                <div class="small text-muted">
                  {s.durationMin} min · ${s.price} · ID: #{s.id}
                </div>
              </div>

              <form method="POST" action="?/remove" on:submit={() => confirm("Delete this service?")}>
                <input type="hidden" name="id" value={s.id} />
                <button class="btn btn-sm btn-outline-salon" type="submit">Delete</button>
              </form>
            </div>

            {#if s.image}
              <div class="mb-2">
                <img src={s.image} alt={s.name} style="max-width: 240px; border-radius: 14px; border: 1px solid rgba(40,41,34,0.08);" />
              </div>
            {/if}

            <!-- UPDATE -->
            <form method="POST" action="?/update" class="row g-2">
              <input type="hidden" name="id" value={s.id} />

              <div class="col-12 col-md-4">
                <label class="form-label small text-muted mb-1">Name</label>
                <input class="form-control" name="name" value={s.name} required />
              </div>

              <div class="col-6 col-md-2">
                <label class="form-label small text-muted mb-1">Duration</label>
                <input class="form-control" name="durationMin" type="number" min="1" value={s.durationMin} required />
              </div>

              <div class="col-6 col-md-2">
                <label class="form-label small text-muted mb-1">Price</label>
                <input class="form-control" name="price" type="number" min="0" value={s.price} required />
              </div>

              <div class="col-12 col-md-4">
                <label class="form-label small text-muted mb-1">Image</label>
                <input class="form-control" name="image" value={s.image ?? ""} placeholder="/images/haircut.jpg" />
              </div>

              <div class="col-12">
                <label class="form-label small text-muted mb-1">Description</label>
                <textarea class="form-control" name="description" rows="2">{s.description ?? ""}</textarea>
              </div>

              <div class="col-12 d-flex gap-2">
                <button class="btn btn-sm btn-salon" type="submit">Save changes</button>
                <a class="btn btn-sm btn-outline-salon" href="/services">Preview services page</a>
              </div>
            </form>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>