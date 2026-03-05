<script>
  import 'bootstrap/dist/css/bootstrap.min.css';
  import '../app.css';
  import { goto } from '$app/navigation';

  const nav = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/booking', label: 'Booking' },
    { href: '/my', label: 'My bookings' },
    { href: '/admin', label: 'Admin' }
  ];
</script>

<nav class="navbar navbar-expand-lg navbar-dark bg-dark border-bottom">
  <div class="container">
    <a class="navbar-brand fw-semibold" href="/">SalonBooking</a>

    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#nav"
      aria-controls="nav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto">
        {#each nav as item}
          <li class="nav-item">
            <a
              class="nav-link"
              href={item.href}
              on:click|preventDefault={() => goto(item.href)}
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</nav>

<main class="bg-light" style="min-height: calc(100vh - 56px);">
  <div class="container py-4">
    <slot />
  </div>
</main>

<footer class="bg-white border-top">
  <div class="container py-3 d-flex justify-content-between small text-muted">
    <span>© {new Date().getFullYear()} SalonBookingSystem</span>
    <span>Group Project</span>
  </div>
</footer>