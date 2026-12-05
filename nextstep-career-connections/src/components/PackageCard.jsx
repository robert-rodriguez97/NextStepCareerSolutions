function PackageCard({
  className,
  tab,
  svg,
  quote,
  title,
  description,
  listItems,
}) {
  return (
    <div className={`package-card ${className}`}>
      <div className="package-card-items">
        <span className="package-card-time">{tab}</span>
        <div className="package-card-svg">{svg}</div>
      </div>
      <div className="package-card-heading">
        <h3 className="package-card-title">{title}</h3>
        <p className="package-card-quote">{quote}</p>
      </div>
      <div className="package-card-description">
        <p>{description}</p>
      </div>
      <div className="list-items-container">
        <h4>What's Included</h4>
        <ul>
          {listItems &&
            listItems.map((item, index) => (
              <li className="package-list-item" key={index}>
                {item}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default PackageCard;
