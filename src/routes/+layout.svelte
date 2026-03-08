<script>
  import "bootstrap/dist/css/bootstrap.min.css";
  import "../app.css";
  import { goto } from "$app/navigation";

  export let data;

  const navBase = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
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
          <!-- ✅ Админу показываем только Home + Admin panel -->
          <li class="nav-item">
            <a class="nav-link nav-pill" href="/" on:click|preventDefault={() => goto("/")}>Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-pill" href="/admin" on:click|preventDefault={() => goto("/admin")}>
              Admin panel
            </a>
          </li>
        {:else}
          <!-- ✅ Обычным пользователям — весь сайт -->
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
  <div class="container d-flex justify-content-between small text-muted">
    <span>© {new Date().getFullYear()} SalonBookingSystem</span>
    <span>Group Project</span>
  </div>
</footer>