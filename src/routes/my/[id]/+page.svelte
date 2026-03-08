<script>
  export let data;
</script>

<div class="container py-4">
  <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
    <div>
      <h1 class="h3 mb-1">Manage booking</h1>
      <div class="text-muted small">
        Booking <b>#{data.appointment.id}</b> · Signed in as <b>{data.user.name}</b>
      </div>
    </div>

    <a class="btn btn-outline-salon" href="/my">← Back to My bookings</a>
  </div>

  <div class="border rounded-4 p-4 bg-white">
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <div class="text-muted small">Service</div>
        <div class="fw-semibold">{data.appointment.serviceName}</div>
      </div>

      <div class="col-12 col-md-6">
        <div class="text-muted small">Staff</div>
        <div class="fw-semibold">{data.appointment.staffName}</div>
      </div>

      <div class="col-12 col-md-6">
        <div class="text-muted small">Date</div>
        <div class="fw-semibold">{data.appointment.date}</div>
      </div>

      <div class="col-12 col-md-6">
        <div class="text-muted small">Time</div>
        <div class="fw-semibold">{data.appointment.time}</div>
      </div>

      <div class="col-12">
        <div class="text-muted small">Status</div>
        <div class="fw-semibold">{data.appointment.status}</div>
      </div>
    </div>

    <hr class="my-4" />

    <div class="d-flex gap-2">
      <a class="btn btn-outline-salon" href="/booking">Book again</a>

      {#if data.appointment.status !== 'cancelled'}
        <form method="POST" action="?/cancel">
          <button class="btn btn-outline-danger" type="submit">
            Cancel booking
          </button>
        </form>
      {/if}
    </div>
  </div>
</div>