<script>
  export let form;
</script>

<div class="row justify-content-center">
  <div class="col-12 col-md-7 col-lg-5">
    <div class="bg-white border rounded-4 shadow-sm p-4">
      <h1 class="h4 fw-bold mb-2">Login</h1>
      <p class="text-muted mb-4">Sign in as user or admin.</p>

      {#if form?.error}
        <div class="alert alert-danger">{form.error}</div>
      {/if}

      <form method="POST" class="d-grid gap-3">
        <div>
          <label class="form-label" for="email">Email</label>
          <input id="email" name="email" class="form-control" type="email" required />
        </div>

        <div>
          <label class="form-label" for="password">Password</label>
          <input id="password" name="password" class="form-control" type="password" required />
        </div>

        <button class="btn btn-salon" type="submit">Sign in</button>
        <a class="btn btn-outline-salon" href="/auth/register">Create account</a>

        <div class="small text-muted">
          Demo: <b>admin@salon.com / admin123</b> · <b>user@salon.com / user1234</b>
        </div>
      </form>
    </div>
  </div>
</div>