export function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container-one">
        <div className="footer-heading-one-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="feather feather-circle"
          >
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
          <div className="footer-heading-one-text">
            <h5 className="footer-heading-one">Next Step</h5>
            <p className="footer-small-heading-one">Career Solutions</p>
          </div>
        </div>
        <p className="footer-container-one-paragraph">
          Empowering professionals and job seekers through bilingual career
          coaching, tailored resume development, and strategic interview
          preparation. Bridging talent with modern career opportunities.
        </p>
      </div>
      <div className="footer-container-two">
        <h5 className="footer-container-two-heading">Direct Contact</h5>
        <div className="footer-container-two-listitems">
          <ul>
            <li>Nelixsa Colon</li>
            <li>(321) 424-0017</li>
            <li>Neststepcolon@gmail.com</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
