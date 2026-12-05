function PaymentCard({ title, description, icon, text }) {
  return (
    <div className="payment-card">
      <div className="payment-card-items">
        <div className="payment-card-icon">{icon}</div>
        <h3 className="payment-card-title">{title}</h3>
      </div>
      <div className="payment-card-info">
        <p className="payment-card-text">{text}</p>
        <p className="payment-card-description">{description}</p>
      </div>
    </div>
  );
}

export default PaymentCard;
