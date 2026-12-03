function ServiceCard({
  time,
  price,
  svg,
  quote,
  title,
  description,
  className,
}) {
  return (
    <div className={`service-card ${className ? className : ""}`}>
      <div className="card-items">
        <div className="time-and-price">
          <p className="service-card-time">{time}</p>
          <p className="service-card-price">{price}</p>
        </div>
        <p className="service-card-svg">{svg}</p>
      </div>
      <div className="card-heading">
        <h3 className="service-card-title">{title}</h3>
        <p className="service-card-quote">{quote}</p>
      </div>
      <p className="service-card-description">{description}</p>
    </div>
  );
}

export default ServiceCard;
