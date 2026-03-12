<script>
  export let data;
</script>

<div class="row g-3">
  <div class="col-12 col-lg-4">
    <div class="bg-white border rounded-4 shadow-sm p-4 h-100">
      <div class="text-muted small">Total revenue (approved)</div>
      <div class="display-6 fw-bold mt-1">${data.revenue}</div>
      <div class="text-muted small mt-2">
        Approved bookings: <b>{data.approvedCount}</b>
      </div>
    </div>
  </div>

  <div class="col-12 col-lg-8">
    <div class="bg-white border rounded-4 shadow-sm p-4 h-100">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <div class="fw-bold">Top services</div>
          <div class="text-muted small">Based on approved bookings</div>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table align-middle mb-0">
          <thead>
            <tr class="small text-muted">
              <th>Service</th>
              <th>Bookings</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {#each data.topServices as s}
              <tr>
                <td class="fw-semibold">{s.name}</td>
                <td>{s.count}</td>
                <td>${s.revenue}</td>
              </tr>
            {/each}
            {#if data.topServices.length === 0}
              <tr>
                <td colspan="3" class="text-muted">No approved bookings yet.</td>
              </tr>
            {/if}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>