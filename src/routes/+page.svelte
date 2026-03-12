<script>
  export let data;
</script>

<!-- HERO SECTION -->
<div class="hero">
  <img src="/images/hero.jpg" alt="Salon" class="hero-img" />
  <div class="hero-overlay">
    <h1 class="hero-title">Welcome to SalonBooking</h1>
    <p class="hero-subtitle">Beauty • Booking • Admin</p>
    <a href="/booking" class="hero-btn">Book appointment</a>
  </div>
  <div class="scroll-hint">↓ Scroll down</div>
</div>

<!-- EXISTING CONTENT -->
<div class="row g-4 align-items-stretch mt-2">
  <!-- Hero card -->
  <div class="col-12 col-lg-7">
    <div class="p-4 p-md-5 bg-white border rounded-4 shadow-sm h-100">
      <div class="d-flex align-items-center gap-2 mb-3">
        <span class="badge rounded-pill text-bg-light border">Beauty • Booking • Admin</span>
        {#if data?.user}
          <span class="badge rounded-pill text-bg-success">Signed in</span>
        {:else}
          <span class="badge rounded-pill text-bg-secondary">Guest</span>
        {/if}
      </div>

      <h1 class="display-6 fw-bold mb-3">Salon Booking System</h1>
      <p class="lead text-muted mb-4">
        Book appointments, manage services and staff schedules — all in one place.
      </p>

      <div class="d-flex gap-2 flex-wrap">
        <a class="btn btn-salon btn-lg" href="/booking">Book appointment</a>
        <a class="btn btn-outline-salon btn-lg" href="/services">Browse services</a>
      </div>

      <hr class="my-4" />

      <div class="row g-3">
        <div class="col-12 col-md-4">
          <div class="border rounded-4 p-3 h-100">
            <div class="fw-semibold">Services</div>
            <div class="small text-muted">Photos, prices, duration.</div>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="border rounded-4 p-3 h-100">
            <div class="fw-semibold">Booking</div>
            <div class="small text-muted">Choose time and submit.</div>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="border rounded-4 p-3 h-100">
            <div class="fw-semibold">Admin</div>
            <div class="small text-muted">Approve / cancel appointments.</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Right panel -->
  <div class="col-12 col-lg-5">
    <div class="qa-card p-4 rounded-4 shadow-sm h-100">
      <h2 class="h4 fw-semibold mb-3">Quick actions</h2>

      <div class="bg-white rounded-4 p-3 text-dark">
        <div class="d-grid gap-2">
          <a class="btn btn-salon" href="/booking">Create booking</a>
          <a class="btn btn-outline-salon" href="/my">My bookings</a>
          <a class="btn btn-outline-salon" href="/admin">Admin dashboard</a>
        </div>

        <hr class="my-3" />

        {#if data?.user}
          <div class="small text-muted">Signed in as <b>{data.user.username}</b></div>
          <a class="btn btn-link p-0 mt-1" href="/auth/logout">Logout</a>
        {:else}
          <div class="small text-muted">Admin features require login.</div>
          <a class="btn btn-link p-0 mt-1" href="/auth/login">Login</a>
        {/if}
      </div>

      <div class="mt-3 small opacity-75">
        Tip: the project looks more "real" if admin is protected by authentication.
      </div>
    </div>
  </div>
</div>

<style>
  .hero {
    position: relative;
    height: 100vh;
    margin-left: calc(-50vw + 50%);
    width: 100vw;
    overflow: hidden;
    margin-bottom: 2rem;
  }

  .hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.55));
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
    padding: 2rem;
  }

  .hero-title {
    font-size: clamp(2rem, 6vw, 4rem);
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 12px rgba(0,0,0,0.3);
  }

  .hero-subtitle {
    font-size: 1rem;
    opacity: 0.85;
    margin-bottom: 2rem;
    letter-spacing: 3px;
    text-transform: uppercase;
  }

  .hero-btn {
    background: #8B4A4A;
    color: white;
    border: none;
    padding: 0.85rem 2.5rem;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s, transform 0.2s;
  }

  .hero-btn:hover {
    background: #6d3535;
    transform: translateY(-2px);
    color: white;
  }

  .scroll-hint {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-size: 0.9rem;
    opacity: 0.7;
    animation: bounce 2s infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(8px); }
  }
</style>