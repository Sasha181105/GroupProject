<script>
  import "bootstrap/dist/css/bootstrap.min.css";
  import "../app.css";
  import { goto } from "$app/navigation";

  export let data;

  const navBase = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/products", label: "Products" },
    { href: "/booking", label: "Booking" },
    { href: "/my", label: "My bookings" },
    { href: "/about", label: "About" },
    { href: "/location", label: "Location" }
  ];

  const initials = (name = "") => {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] ?? "";
    const b = parts[1]?.[0] ?? "";
    return (a + b).toUpperCase();
  };
</script>

<nav class="navbar navbar-expand-lg navbar-salon">
  <div class="container">
    <a class="navbar-brand brand-badge" href="/" on:click|preventDefault={() => goto("/")}>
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
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">

        {#if data.user?.role === "admin"}
          <li class="nav-item">
            <a class="nav-link nav-pill" href="/" on:click|preventDefault={() => goto("/")}>Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-pill" href="/admin" on:click|preventDefault={() => goto("/admin")}>
              Admin panel
            </a>
          </li>
        {:else}
          {#each navBase as item}
            <li class="nav-item">
              <a
                class="nav-link nav-pill"
                href={item.href}
                on:click|preventDefault={() => goto(item.href)}
              >
                {item.label}
              </a>
            </li>
          {/each}
        {/if}

        <li class="nav-item ms-lg-2">
          {#if data.user}
            <div class="user-chip">
              <div class="user-avatar">{initials(data.user.name)}</div>
              <div class="user-text">
                <div class="user-hello">Hi,</div>
                <div class="user-name">{data.user.name}</div>
              </div>
              <a class="user-logout" href="/auth/logout">Logout</a>
            </div>
          {:else}
            <div class="d-flex gap-2">
              <a class="btn btn-outline-salon btn-sm" href="/auth/login">Login</a>
              <a class="btn btn-salon btn-sm" href="/auth/register">Register</a>
            </div>
          {/if}
        </li>

      </ul>
    </div>
  </div>
</nav>

<main>
  <div class="container py-4">
    <slot />
  </div>
</main>

<footer class="footer-salon">
  <div class="container">

    <!-- Top row: brand left, nav center, group project right -->
    <div class="footer-top">
      <div class="footer-brand">
        <span class="footer-brand-mark"></span>
        <span class="footer-brand-name">SalonBookingSystem</span>
      </div>

      <nav class="footer-nav">
        {#each navBase as item}
          <a href={item.href}>{item.label}</a>
        {/each}
      </nav>

      <div class="footer-right">
        <span class="footer-group">Group Project</span>
      </div>
    </div>

    <hr class="footer-divider" />

    <!-- Bottom row: copyright left, payment icons right -->
    <div class="footer-bottom">
      <span class="footer-copy">© {new Date().getFullYear()} SalonBookingSystem. All rights reserved.</span>

      <div class="payment-icons">
        <!-- Visa -->
        <svg class="pay-icon" viewBox="0 0 50 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="50" height="16" rx="3" fill="#1A1F71"/>
          <text x="5" y="12" font-family="Arial" font-size="9" font-weight="bold" fill="white">VISA</text>
        </svg>

        <!-- Mastercard -->
        <svg class="pay-icon" viewBox="0 0 50 32" xmlns="http://www.w3.org/2000/svg">
          <rect width="50" height="32" rx="4" fill="#252525"/>
          <circle cx="19" cy="16" r="10" fill="#EB001B"/>
          <circle cx="31" cy="16" r="10" fill="#F79E1B"/>
          <path d="M25 8.3a10 10 0 0 1 0 15.4A10 10 0 0 1 25 8.3z" fill="#FF5F00"/>
        </svg>

        <!-- Apple Pay -->
        <svg class="pay-icon" viewBox="0 0 50 22" xmlns="http://www.w3.org/2000/svg">
          <rect width="50" height="22" rx="3" fill="#000"/>
          <text x="6" y="15" font-family="Arial" font-size="7" fill="white"></text>
          <text x="5" y="15" font-family="Arial" font-size="8" font-weight="bold" fill="white">Pay</text>
          <text x="3" y="10" font-family="Arial" font-size="6" fill="white"> Apple</text>
        </svg>

        <!-- Google Pay -->
        <svg class="pay-icon" viewBox="0 0 55 22" xmlns="http://www.w3.org/2000/svg">
          <rect width="55" height="22" rx="3" fill="#fff" stroke="#ddd" stroke-width="1"/>
          <text x="5" y="15" font-family="Arial" font-size="8" font-weight="bold">
            <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan>
          </text>
          <text x="34" y="15" font-family="Arial" font-size="8" font-weight="bold" fill="#5F6368">Pay</text>
        </svg>
      </div>
    </div>

  </div>
</footer>

<style>
  .footer-salon {
    background: #1a1a1a;
    color: #aaa;
    padding: 2rem 0 1.5rem;
    margin-top: 3rem;
  }

  .footer-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1.25rem;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .footer-brand-mark {
    display: inline-block;
    width: 20px;
    height: 20px;
    background: #8B4A4A;
    border-radius: 50%;
    opacity: 0.85;
  }

  .footer-brand-name {
    color: #fff;
    font-weight: 600;
    font-size: 0.95rem;
  }

  .footer-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.25rem;
    justify-content: center;
  }

  .footer-nav a {
    color: #aaa;
    text-decoration: none;
    font-size: 0.85rem;
    transition: color 0.2s;
  }

  .footer-nav a:hover {
    color: #fff;
  }

  .footer-right {
    text-align: right;
  }

  .footer-group {
    font-size: 0.85rem;
    color: #777;
  }

  .footer-divider {
    border-color: #333;
    margin: 0 0 1rem;
  }

  .footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .footer-copy {
    font-size: 0.8rem;
    color: #666;
  }

  .payment-icons {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .pay-icon {
    height: 24px;
    border-radius: 3px;
  }
</style>