import BookNow from "./BookNow";

function PackageCard({
  className,
  tab,
  svg,
  quote,
  title,
  description,
  price,
  listItems,
  footerHeading,
  footerText,
  includedLabel,
}) {
  return (
    <div className={`package-card ${className}`}>
      <div className="package-card-items">
        <div className="package-card-item-text-wrapper">
          <span className="package-card-time">{tab}</span>
          <span className="package-card-price">{price}</span>
        </div>
        <div className="package-card-svg">{svg}</div>
      </div>
      <div className="package-card-heading">
        <h3 className="package-card-title ">{title}</h3>
        <p className="package-card-quote">{quote}</p>
      </div>
      <div className="package-card-description">
        <p>{description}</p>
      </div>
      <div className="list-items-container">
        <h4>{includedLabel}</h4>
        <ul>
          {listItems &&
            listItems.map((item, index) => (
              <li className="package-list-item" key={index}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6 check-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>

                {item}
              </li>
            ))}
        </ul>
      </div>
      <div className="service-card-footer-container">
        <h5 className="service-card-footer-heading">{footerHeading}</h5>
        <p className="service-card-footer-text">{footerText}</p>
      </div>
      <BookNow text="Book Now" />
    </div>
  );
}

export default PackageCard;
