<script>
  export let data;
  import { enhance } from '$app/forms';
</script>

<div class="container py-4">
  <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
    <div>
      <h1 class="h3 mb-1">My bookings</h1>
      <div class="text-muted small">
        Signed in as <b>{data.user.name}</b>
      </div>
    </div>

    <a class="btn btn-salon" href="/booking">Create booking</a>
  </div>

  {#if !data.appointments || data.appointments.length === 0}
    <div class="border rounded-4 p-4 bg-white">
      <div class="fw-semibold mb-1">No bookings yet</div>
      <div class="text-muted mb-3">Create your first appointment in a minute.</div>
      <a class="btn btn-salon" href="/booking">Book appointment</a>
    </div>
  {:else}
    <div class="row g-3">
      {#each data.appointments as a}
        <div class="col-12">
          <div class="border rounded-4 p-3 bg-white d-flex justify-content-between align-items-start gap-3">
            <div>
              <div class="fw-semibold">
                {a.serviceName} — {a.date} {a.time}
              </div>

              <div class="small text-muted mt-1">
                Staff: <b>{a.staffName}</b>
                · Status: <b>{a.status}</b>
                · ID: <b>#{a.id}</b>
              </div>
            </div>

            <div class="d-flex gap-2">
              <!-- ✅ MANAGE -->
              <a class="btn btn-sm btn-outline-salon" href={`/my/${a.id}`}>
                Manage
              </a>

              <a class="btn btn-sm btn-outline-salon" href="/booking">
                Book again
              </a>

              {#if a.status !== 'cancelled'}
                <form method="POST" action="?/cancel" use:enhance>
                  <input type="hidden" name="id" value={a.id} />
                  <button type="submit" class="btn btn-sm btn-outline-danger">
                    Cancel
                  </button>
                </form>
              {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>