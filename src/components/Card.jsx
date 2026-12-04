function Card(){
    const title = "My Awesome Project";
    const description = "This is a description of something cool I built.";
    const emoji = "🚀";

    return (
        <div className="card">
            <span style={{ fontSize: "24px", fontWeight: "bold" }}>{emoji}</span>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}

export default Card;