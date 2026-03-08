<script>
  export let data;

  // data?.error может прийти из server
</script>

<div class="row justify-content-center">
  <div class="col-12 col-md-8 col-lg-5">
    <div class="card-salon p-4">
      <h1 class="h4 fw-bold mb-1">Create account</h1>
      <div class="text-muted mb-3">Register to book appointments and manage your bookings.</div>

      {#if data?.error}
        <div class="alert alert-danger">{data.error}</div>
      {/if}

      <form method="POST" class="row g-3">
        <div class="col-12">
          <label class="form-label">Name</label>
          <input class="form-control" name="name" placeholder="Your name" required />
        </div>

        <div class="col-12">
          <label class="form-label">Email</label>
          <input class="form-control" type="email" name="email" placeholder="name@email.com" required />
        </div>

        <div class="col-12">
          <label class="form-label">Password</label>
          <input class="form-control" type="password" name="password" placeholder="Min 6 characters" required />
        </div>

        <div class="col-12">
          <label class="form-label">Confirm password</label>
          <input class="form-control" type="password" name="confirm" placeholder="Repeat password" required />
        </div>

        <div class="col-12 d-grid gap-2">
          <button class="btn btn-salon" type="submit">Register</button>
          <a class="btn btn-outline-salon" href="/auth/login">Already have an account? Login</a>
        </div>
      </form>
    </div>
  </div>
</div>