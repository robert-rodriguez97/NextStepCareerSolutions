export default function TestimonialCard({ title, story, quote, takeaway }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" />
        </svg>
      </div>
      <h3 className="testimonial-card-title">{title}</h3>
      <p className="testimonial-card-story">{story}</p>
      {quote && <blockquote className="testimonial-card-quote">{quote}</blockquote>}
      {takeaway && <p className="testimonial-card-takeaway">{takeaway}</p>}
    </article>
  );
}
