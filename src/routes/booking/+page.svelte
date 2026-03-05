<script>
  const services = ['Haircut', 'Hair Coloring', 'Manicure', 'Massage'];
  const staff = ['Anna', 'Maria', 'Kate'];

  let service = services[0];
  let master = staff[0];
  let date = '';
  let time = '';
  let name = '';
  let email = '';

  let submitted = false;

  function submit() {
    submitted = true;
  }
</script>

<div class="row g-4">
  <div class="col-12 col-lg-7">
    <div class="bg-white border rounded-4 shadow-sm p-4">
      <h1 class="h4 fw-bold mb-3">Book an appointment</h1>

      <form on:submit|preventDefault={submit} class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label">Service</label>
          <select class="form-select" bind:value={service}>
            {#each services as s}
              <option value={s}>{s}</option>
            {/each}
          </select>
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Staff member</label>
          <select class="form-select" bind:value={master}>
            {#each staff as m}
              <option value={m}>{m}</option>
            {/each}
          </select>
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Date</label>
          <input class="form-control" type="date" bind:value={date} required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Time</label>
          <input class="form-control" type="time" bind:value={time} required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Your name</label>
          <input class="form-control" bind:value={name} placeholder="e.g. John Doe" required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Email</label>
          <input class="form-control" type="email" bind:value={email} placeholder="name@email.com" required />
        </div>

        <div class="col-12 d-flex gap-2">
          <button class="btn btn-primary" type="submit">Create booking</button>
          <a class="btn btn-outline-secondary" href="/services">Back to services</a>
        </div>
      </form>
    </div>
  </div>

  <div class="col-12 col-lg-5">
    <div class="bg-dark text-white rounded-4 shadow-sm p-4">
      <h2 class="h5 fw-semibold mb-3">Summary</h2>

      <div class="small text-white-50">Selected service</div>
      <div class="fw-semibold mb-3">{service}</div>

      <div class="small text-white-50">Staff</div>
      <div class="fw-semibold mb-3">{master}</div>

      <div class="small text-white-50">Date & time</div>
      <div class="fw-semibold mb-3">{date || '—'} {time || ''}</div>

      {#if submitted}
        <div class="alert alert-success mt-3 mb-0">
          Booking submitted (demo). Next step: save it to database.
        </div>
      {:else}
        <div class="text-white-50 small mt-3">
          Next step: we will connect database and generate available time slots.
        </div>
      {/if}
    </div>
  </div>
</div>