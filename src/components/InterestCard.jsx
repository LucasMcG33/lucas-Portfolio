function InterestCard(){
    const title = "Rowing";
    const description = "Really fun sport, great to make friends and exercise. Very physically hard, but worth it.";
    const emoji = "🚣";
    const rating = "⭐⭐⭐⭐⭐";

    return (
        <div className="card">
            <span style={{ fontSize: "24px", fontWeight: "bold" }}>{emoji}</span>
            <h2>{title}</h2>
            <p>Rating: {rating}</p>
            <p>{description}</p>
        </div>
    )
}

export default InterestCard;