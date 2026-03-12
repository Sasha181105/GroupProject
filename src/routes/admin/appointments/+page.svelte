<script>
  export let data;

  const badge = (s) => {
    if (s === "approved") return "badge-success-soft";
    if (s === "cancelled") return "badge-soft";
    return "badge-soft";
  };
</script>

<div class="bg-white border rounded-4 shadow-sm p-4">
  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
    <div>
      <h1 class="h4 fw-bold mb-1">Manage appointments</h1>
      <div class="text-muted">Approve, cancel or edit booking time.</div>
    </div>
    <div class="text-muted small">Total: <b>{data.appointments.length}</b></div>
  </div>

  <div class="table-responsive">
    <table class="table align-middle">
      <thead>
        <tr class="small text-muted">
          <th>ID</th>
          <th>Client</th>
          <th>Service</th>
          <th>Staff</th>
          <th style="width: 280px;">Date & time</th>
          <th>Status</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>

      <tbody>
        {#each data.appointments as a}
          <tr>
            <td class="fw-semibold">#{a.id}</td>

            <td>
              <div class="fw-semibold">{a.userName || "—"}</div>
              <div class="small text-muted">{a.userEmail || ""}</div>
            </td>

            <td>
              <div class="fw-semibold">{a.serviceName || "—"}</div>

              {#if a.effectiveDiscount > 0}
                <div class="small">
                  <span class="text-decoration-line-through text-muted me-2">
                    ${a.price}
                  </span>
                  <span class="fw-semibold text-danger">
                    ${a.finalPrice}
                  </span>
                  <span class="badge text-bg-danger ms-2">
                    -{a.effectiveDiscount}%
                  </span>
                </div>
              {:else}
                <div class="small text-muted">${a.price ?? "—"}</div>
              {/if}
            </td>

            <td class="fw-semibold">{a.staffName || "—"}</td>

            <td>
              <form method="POST" action="?/editTime" class="d-flex gap-2 align-items-center">
                <input type="hidden" name="id" value={a.id} />
                <input class="form-control form-control-sm" type="date" name="date" value={a.date} />
                <input class="form-control form-control-sm" type="time" name="time" value={a.time} />
                <button class="btn btn-sm btn-outline-salon" type="submit">Save</button>
              </form>
            </td>

            <td>
              <span class={"badge " + badge(a.status)}>{a.status}</span>
            </td>

            <td class="text-end">
              <div class="d-flex justify-content-end gap-2 flex-wrap">
                <form method="POST" action="?/approve">
                  <input type="hidden" name="id" value={a.id} />
                  <button class="btn btn-sm btn-salon" type="submit" disabled={a.status === "approved"}>
                    Approve
                  </button>
                </form>

                <form method="POST" action="?/cancel">
                  <input type="hidden" name="id" value={a.id} />
                  <button class="btn btn-sm btn-outline-salon" type="submit" disabled={a.status === "cancelled"}>
                    Cancel
                  </button>
                </form>
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>