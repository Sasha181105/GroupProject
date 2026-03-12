<script>
  export let data;

  const services = [
    { id: 1, name: "Haircut" },
    { id: 2, name: "Hair Coloring" },
    { id: 3, name: "Manicure" },
    { id: 4, name: "Massage" }
  ];

  const staff = [
    { id: 1, name: "Anna",   serviceIds: [1, 2] },
    { id: 2, name: "Maria",  serviceIds: [2] },
    { id: 3, name: "Kate",   serviceIds: [3] },
    { id: 4, name: "Sophie", serviceIds: [4] }
  ];

  let serviceId = services[0].id;
  let date = "";
  let time = "";
  let name = "";
  let email = "";

  $: filteredStaff = staff.filter(m => m.serviceIds.includes(Number(serviceId)));
  $: staffId = filteredStaff[0]?.id;

  // Min date = today
  const today = new Date().toISOString().split("T")[0];

  // Get day of week from selected date (0=Sun, 6=Sat)
  $: selectedDay = date ? new Date(date + "T00:00:00").getDay() : null;
  $: isSunday = selectedDay === 0;
  $: isSaturday = selectedDay === 6;

  // Working hours based on day
  $: minTime = date ? "08:00" : "";
  $: maxTime = date ? (isSaturday ? "17:00" : "19:00") : "";

  // Validation error messages
  $: dateError = isSunday ? "We are closed on Sundays. Please pick another day." : "";
  $: timeError = (() => {
    if (!date || !time) return "";
    const [h, m] = time.split(":").map(Number);
    const minutes = h * 60 + m;
    const open = isSaturday ? 10 * 60 : 8 * 60;
    const close = isSaturday ? 17 * 60 : 19 * 60;
    if (minutes < open) return `We open at ${isSaturday ? "10:00" : "08:00"} on ${isSaturday ? "Saturdays" : "weekdays"}.`;
    if (minutes > close) return `We close at ${isSaturday ? "17:00" : "19:00"} on ${isSaturday ? "Saturdays" : "weekdays"}.`;
    return "";
  })();

  $: isValid = !dateError && !timeError && date && time && name && email;
</script>

<div class="row g-4">
  <div class="col-12 col-lg-7">
    <div class="bg-white border rounded-4 shadow-sm p-4">
      <h1 class="h4 fw-bold mb-1">Book an appointment</h1>
      <p class="text-muted small mb-3">Mon–Fri 08:00–19:00 · Sat 10:00–17:00 · Closed Sunday</p>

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
          <input
            class="form-control"
            class:is-invalid={dateError}
            type="date"
            bind:value={date}
            name="date"
            min={today}
            required
          />
          {#if dateError}
            <div class="invalid-feedback">{dateError}</div>
          {/if}
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">
            Time
            {#if date && !isSunday}
              <span class="text-muted fw-normal">
                ({isSaturday ? "10:00–17:00" : "08:00–19:00"})
              </span>
            {/if}
          </label>
          <input
            class="form-control"
            class:is-invalid={timeError}
            type="time"
            bind:value={time}
            name="time"
            min={minTime}
            max={maxTime}
            disabled={isSunday}
            required
          />
          {#if timeError}
            <div class="invalid-feedback">{timeError}</div>
          {/if}
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Your name</label>
          <input class="form-control" bind:value={name} name="name" placeholder="e.g. John Doe" required />
        </div>

        <div class="col-12 col-md-6">
          <label class="form-label">Email</label>
          <input class="form-control" type="email" bind:value={email} name="email" placeholder="name@email.com" required />
        </div>

        <div class="col-12 d-flex gap-2">
          <button class="btn btn-primary" type="submit" disabled={!isValid}>Create booking</button>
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

        {#if dateError}
          <div class="alert alert-warning py-2 small mt-2">{dateError}</div>
        {:else if timeError}
          <div class="alert alert-warning py-2 small mt-2">{timeError}</div>
        {/if}

        <div class="summary-note">
          After submit you will be redirected to "My bookings".
        </div>
      </div>
    </div>
  </div>
</div>