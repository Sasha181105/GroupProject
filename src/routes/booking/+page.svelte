<script>
  export let data;

  const services = [
    { id: 1, name: "Haircut" },
    { id: 2, name: "Hair Coloring" },
    { id: 3, name: "Manicure" },
    { id: 4, name: "Massage" }
  ];

  const staff = [
    { id: 1, name: "Anna",  serviceIds: [1, 2] },   // Haircut, Hair Coloring
    { id: 2, name: "Maria", serviceIds: [2] },        // Hair Coloring
    { id: 3, name: "Kate",  serviceIds: [3] },        // Manicure
    { id: 4, name: "Sophie", serviceIds: [4] }        // Massage
  ];

  let serviceId = services[0].id;
  let date = "";
  let time = "";
  let name = "";
  let email = "";

  // Filtered staff based on selected service
  $: filteredStaff = staff.filter(m => m.serviceIds.includes(Number(serviceId)));
  $: staffId = filteredStaff[0]?.id;
</script>

<div class="row g-4">
  <div class="col-12 col-lg-7">
    <div class="bg-white border rounded-4 shadow-sm p-4">
      <h1 class="h4 fw-bold mb-3">Book an appointment</h1>

      <form method="POST" class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label">Service</label>
          <select class="form-select" bind:value={serviceId} name="serviceId">
            {#each services as s}
              <option value={s.id}>{s.name}</option>
            {/each}
          </select>
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Staff member</label>
          <select class="form-select" bind:value={staffId} name="staffId">
            {#each filteredStaff as m}
              <option value={m.id}>{m.name}</option>
            {/each}
          </select>
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Date</label>
          <input class="form-control" type="date" bind:value={date} name="date" required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Time</label>
          <input class="form-control" type="time" bind:value={time} name="time" required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Your name</label>
          <input class="form-control" bind:value={name} placeholder="e.g. John Doe" />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Email</label>
          <input class="form-control" type="email" bind:value={email} placeholder="name@email.com" />
        </div>

        <div class="col-12 d-flex gap-2">
          <button class="btn btn-primary" type="submit">Create booking</button>
          <a class="btn btn-outline-secondary" href="/services">Back to services</a>
        </div>
      </form>
    </div>
  </div>

  <div class="col-12 col-lg-5">
    <div class="summary-card h-100">
      <div class="summary-head">
        <div class="summary-title">Summary</div>
        <div class="summary-badge">Preview</div>
      </div>

      <div class="summary-body">
        <div class="summary-label">Selected service</div>
        <div class="summary-value">
          {services.find(s => s.id === Number(serviceId))?.name}
        </div>

        <div class="summary-label">Staff</div>
        <div class="summary-value">
          {filteredStaff.find(s => s.id === Number(staffId))?.name}
        </div>

        <div class="summary-label">Date & time</div>
        <div class="summary-value">{date || "—"} {time || ""}</div>

        <div class="summary-note">
          After submit you will be redirected to "My bookings".
        </div>
      </div>
    </div>
  </div>
</div>