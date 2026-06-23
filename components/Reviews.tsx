const reviews = [
  {
    stars: '★★★★★',
    text: 'Best hospital in Madhubani. The gynaecology department doctors give very good treatment. My wife was treated here and we are very satisfied with the care she received. Highly recommend to all families.',
    initial: 'R',
    name: 'Ramesh Kumar',
    location: 'Madhubani',
  },
  {
    stars: '★★★★★',
    text: 'Low fees and affordable bed charges — thank you so much. We came from a nearby village and were worried about costs. The doctors are kind and the staff helped us at every step. Very happy.',
    initial: 'S',
    name: 'Sunita Devi',
    location: 'Laheriya Ganj',
  },
  {
    stars: '★★★★★',
    text: 'We came at midnight with an emergency and the team was ready. 24 hours service is a blessing for this area. Doctors responded quickly and our family member recovered well. God bless this hospital.',
    initial: 'M',
    name: 'Mohammad Irfan',
    location: 'Madhubani',
  },
  {
    stars: '★★★★☆',
    text: 'Good hospital with caring staff. The gynaecology team is especially excellent — doctor explains everything patiently. Fees are very reasonable compared to private hospitals in the city. Will visit again.',
    initial: 'P',
    name: 'Priya Singh',
    location: 'Madhubani',
  },
]

export default function Reviews() {
  return (
    <section className="section section-alt" id="reviews">
      <div className="container">
        <div className="section-header">
          <div className="section-label">What Patients Say</div>
          <h2 className="section-title">Trusted by families across Madhubani</h2>
          <p className="section-sub">
            Real words from real patients. See why we&apos;re rated 4.7 stars on Google.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review-card" key={r.name}>
              <div className="stars">{r.stars}</div>
              <p className="review-text">{r.text}</p>
              <div className="reviewer">
                <div className="reviewer-avatar">{r.initial}</div>
                <div>
                  <div className="reviewer-name">{r.name}</div>
                  <div className="reviewer-meta">{r.location} · Google Review</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="google-badge">
          <div className="g-logo">G</div>
          <div className="g-score">4.7</div>
          <div className="g-details">
            <div className="g-stars">★★★★★</div>
            <div className="g-count">Based on 21 Google Reviews</div>
          </div>
          <a
            href="https://maps.google.com/?q=Madhubani+Care+Hospital"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ marginLeft: 'auto' }}
          >
            See All Reviews →
          </a>
        </div>
      </div>
    </section>
  )
}
