import "./GuestCard.css";

function GuestCard({ id, name, deleteGuest }) {
  return (
    <div className="guest-card">
      <p className="guest-card__name">{name}</p>

      <button
        className="guest-card__delete-btn"
        onClick={() => deleteGuest(id)}
      >
        ✕
      </button>
    </div>
  );
}

export default GuestCard;
