<script>
  import 'bootstrap/dist/css/bootstrap.min.css';
  import '../app.css';
  import { goto } from '$app/navigation';

  const nav = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/booking', label: 'Booking' },
    { href: '/my', label: 'My bookings' },
	{ href: '/about', label: 'About' },
    { href: '/location', label: 'Location' },
    { href: '/admin', label: 'Admin' }
  ];
</script>

<div class="page-wrap">
  <!-- ✅ NAV -->
  <nav class="navbar navbar-expand-lg navbar-salon">
    <div class="container py-2">
      <a class="text-decoration-none text-reset brand-badge" href="/" on:click|preventDefault={() => goto('/')}>
        <span class="brand-mark"></span>
        <span>SalonBooking</span>
      </a>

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
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1 mt-3 mt-lg-0">
          {#each nav as item}
            <li class="nav-item">
              <a
                class="btn btn-ghost btn-sm"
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

  <!-- ✅ MAIN (важно: без bg-light) -->
  <main class="container py-4">
    <slot />
  </main>

  <!-- ✅ FOOTER -->
  <footer class="footer-salon">
    <div class="container d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
      <div>
        <div class="fw-semibold d-flex align-items-center gap-2">
          <span class="brand-mark" style="width:28px;height:28px;border-radius:12px;"></span>
          SalonBooking
        </div>
        <div class="small" style="color: rgba(40,41,34,0.65);">
          Book appointments • manage services • staff schedules
        </div>
      </div>

      <div class="d-flex gap-3 flex-wrap small">
        <a class="footer-link" href="/booking" on:click|preventDefault={() => goto('/booking')}>Booking</a>
        <a class="footer-link" href="/services" on:click|preventDefault={() => goto('/services')}>Services</a>
        <a class="footer-link" href="/my" on:click|preventDefault={() => goto('/my')}>My bookings</a>
      </div>

      <div class="small" style="color: rgba(40,41,34,0.55);">
        © {new Date().getFullYear()} SalonBookingSystem
      </div>
    </div>
  </footer>
</div>