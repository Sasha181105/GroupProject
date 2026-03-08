<script>
  const services = [
    { id: 1, name: 'Haircut', duration: 45, price: 30, img: '/images/haircut.jpg' },
    { id: 2, name: 'Hair Coloring', duration: 90, price: 80, img: '/images/coloring.jpg' },
    { id: 3, name: 'Manicure', duration: 60, price: 35, img: '/images/manicure.jpeg' },
    { id: 4, name: 'Massage', duration: 60, price: 50, img: '/images/massage.jpg' }
  ];
</script>

<div class="d-flex align-items-center justify-content-between mb-3">
  <div>
    <h1 class="h3 fw-bold mb-1">Services</h1>
    <div class="text-muted">Choose a service to book an appointment.</div>
  </div>
</div>

<div class="row g-3">
  {#each services as s}
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card border-0 shadow-sm h-100">
        <img class="card-img-top" src={s.img} alt={s.name} />
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start">
            <h2 class="h5 fw-semibold mb-2">{s.name}</h2>
            <span class="badge text-bg-light border">${s.price}</span>
          </div>

          <div class="text-muted small mb-3">Duration: {s.duration} min</div>

          <a class="btn btn-salon mt-auto" href={`/booking?serviceId=${s.id}`}>
            Book
          </a>
        </div>
      </div>
    </div>
  {/each}
</div>