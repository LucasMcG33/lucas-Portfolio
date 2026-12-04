function AboutMeCard(){
    const title = "About Me";
    const description = "I love rowing, gaming, art, hiking and backpacking, D&D, and Warhammer 40k.";
    const emoji = "🚣⛰️🎨🎲";
    const fact = "I have been in the credits of a game! Its called Gunstoppable"

    return (
        <div className="card">
            <span style={{ fontSize: "24px", fontWeight: "bold" }}>{emoji}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>Fun Fact: {fact}</p>
        </div>
    )
}

export default AboutMeCard;