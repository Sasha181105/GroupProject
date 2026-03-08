<script>
  const info = {
    name: "SalonBooking",
    address: "123 Beauty Street, City, Country",
    phone: "+1 (000) 000-0000",
    email: "hello@salonbooking.com",
    hours: [
      { day: "Mon–Fri", time: "09:00 – 19:00" },
      { day: "Sat", time: "10:00 – 18:00" },
      { day: "Sun", time: "Closed" }
    ]
  };

  // ✅ Вставь сюда ссылку на Google Maps Embed (iframe src)
  const mapEmbed =
    "https://www.google.com/maps?q=New%20York&output=embed";
</script>

<div class="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-3">
  <div>
    <h1 class="h3 fw-bold mb-1">Location</h1>
    <div class="text-muted">How to find us, contact info, and working hours.</div>
  </div>

  <div class="d-flex gap-2">
    <a class="btn btn-outline-salon" href="/about">About</a>
    <a class="btn btn-salon" href="/booking">Book now</a>
  </div>
</div>

<div class="row g-3">
  <div class="col-12 col-lg-5">
    <div class="card-salon p-4">
      <h2 class="h5 fw-bold mb-3">{info.name}</h2>

      <div class="mb-3">
        <div class="text-muted small">Address</div>
        <div class="fw-semibold">{info.address}</div>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-12 col-md-6">
          <div class="text-muted small">Phone</div>
          <div class="fw-semibold">{info.phone}</div>
        </div>
        <div class="col-12 col-md-6">
          <div class="text-muted small">Email</div>
          <div class="fw-semibold">{info.email}</div>
        </div>
      </div>

      <div class="text-muted small mb-2">Working hours</div>
      <div class="border rounded-4 p-3 bg-white">
        {#each info.hours as h}
          <div class="d-flex justify-content-between py-1">
            <span class="fw-semibold">{h.day}</span>
            <span class="text-muted">{h.time}</span>
          </div>
        {/each}
      </div>

      <div class="mt-3 text-muted small">
        Tip: arrive 5–10 minutes early to enjoy a calm start.
      </div>
    </div>

    <div class="card-salon p-4 mt-3">
      <h3 class="h6 fw-bold mb-2">How to get here</h3>
      <ul class="text-muted mb-0">
        <li>Nearest metro/bus stop: <b>Central Station</b> (5 min walk)</li>
        <li>Parking available nearby</li>
        <li>Entrance: ground floor, glass door</li>
      </ul>
    </div>
  </div>

  <div class="col-12 col-lg-7">
    <div class="card-salon p-3">
      <div style="border-radius: 16px; overflow: hidden; border: 1px solid rgba(40,41,34,0.08);">
        <iframe
          title="map"
          src={mapEmbed}
          width="100%"
          height="420"
          style="border:0; display:block;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div class="d-flex justify-content-between flex-wrap gap-2 mt-3">
        <a class="btn btn-outline-salon" href="/services">Browse services</a>
        <a class="btn btn-salon" href="/booking">Create booking</a>
      </div>
    </div>
  </div>
</div>