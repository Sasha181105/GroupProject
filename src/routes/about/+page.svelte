<script>
  const team = [
    {
      name: "Anna",
      title: "Senior Hair Stylist",
      photo: "/images/staff-anna.jpg",
      bio: "Specializes in clean cuts, layered styles and natural-looking blowouts.",
      tags: ["Haircuts", "Styling", "Consultation"]
    },
    {
      name: "Maria",
      title: "Hair Colorist",
      photo: "/images/staff-maria.jpg",
      bio: "Balayage, highlights and color correction with soft natural results.",
      tags: ["Balayage", "Highlights", "Tone"]
    },
    {
      name: "Kate",
      title: "Nail Artist",
      photo: "/images/staff-kate.jpg",
      bio: "Manicure, gel polish and elegant minimal nail design.",
      tags: ["Manicure", "Gel", "Design"]
    },
    {
      name: "Sophie",
      title: "Massage Therapist",
      photo: "/images/staff-massage.jpg",
      bio: "Relaxing and therapeutic massage focused on stress relief.",
      tags: ["Relax", "Therapy", "Wellness"]
    }
  ];

  const reviews = [
    {
      name: "Sofia",
      rating: 5,
      text: "Perfect haircut and very friendly atmosphere."
    },
    {
      name: "Daniel",
      rating: 5,
      text: "Best coloring I've had. Maria is amazing."
    },
    {
      name: "Olena",
      rating: 5,
      text: "My manicure always lasts weeks!"
    }
  ];

  const stars = (n) => "★★★★★".slice(0, n);
</script>

<div class="container py-4">

  <div class="mb-4">
    <h1 class="fw-bold">About our salon</h1>
    <p class="text-muted">
      Meet the team and learn what makes our salon special.
    </p>
  </div>

  <div class="row g-3 mb-5">
    <div class="col-lg-7">
      <div class="card-salon p-4 h-100">
        <div class="badge badge-soft mb-2">Calm • Clean • Personal</div>
        <h2 class="h5 fw-bold mb-2">A cozy place for beauty routines</h2>
        <p class="text-muted">
          We focus on natural-looking results, clear communication and a warm
          atmosphere. Whether you come for a quick refresh or a full
          transformation, our team will help you feel confident.
        </p>
      </div>
    </div>

    <div class="col-lg-5">
      <div class="card-salon p-4 h-100">
        <h3 class="h6 fw-bold mb-3">What we’re best at</h3>

        <div class="d-flex flex-wrap gap-2">
          <span class="badge badge-soft">Haircuts</span>
          <span class="badge badge-soft">Coloring</span>
          <span class="badge badge-soft">Manicure</span>
          <span class="badge badge-soft">Massage</span>
          <span class="badge badge-soft">Consultations</span>
        </div>
      </div>
    </div>
  </div>

  <h2 class="fw-bold mb-3">Our masters</h2>

  <div class="row g-4 mb-5">

    {#each team as m}
      <div class="col-md-6 col-lg-3">

        <div class="card-salon p-4 text-center h-100">

          <div class="staff-avatar">
            <img src={m.photo} alt={m.name} />
          </div>

          <h5 class="mt-3 mb-0">{m.name}</h5>
          <div class="text-muted small mb-2">{m.title}</div>

          <p class="small staff-bio">
            {m.bio}
          </p>

          <div class="d-flex flex-wrap justify-content-center gap-2 mb-3">
            {#each m.tags as tag}
              <span class="badge badge-soft">{tag}</span>
            {/each}
          </div>

          <a href="/booking" class="btn btn-outline-salon btn-sm w-100">
            Book appointment
          </a>

        </div>

      </div>
    {/each}

  </div>

  <h2 class="fw-bold mb-3">Client reviews</h2>

  <div class="row g-3">

    {#each reviews as r}
      <div class="col-lg-4">

        <div class="card-salon p-4 h-100">

          <div class="d-flex justify-content-between mb-2">
            <strong>{r.name}</strong>
            <span style="color:var(--wine)">
              {stars(r.rating)}
            </span>
          </div>

          <p class="text-muted mb-0">
            {r.text}
          </p>

        </div>

      </div>
    {/each}

  </div>

</div>

<style>

.staff-avatar{
  width:140px;
  height:140px;
  margin:0 auto;
  border-radius:50%;
  overflow:hidden;
  background:#fff;
  border:3px solid rgba(147,88,94,0.2);
  display:flex;
  align-items:center;
  justify-content:center;
}

.staff-avatar img{
  width:100%;
  height:100%;
  object-fit:contain;
}

.staff-bio{
  min-height:60px;
  color:rgba(40,41,34,0.75);
}

</style>