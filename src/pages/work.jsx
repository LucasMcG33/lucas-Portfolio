import projects from "../data/projects.js";
import Card from "../components/Card.jsx";

function Work() {
    return (
        <div>
            <h1>My Projects</h1>
            {projects.map(card => (
                <Card
                    key={card.id}
                    title={card.title}
                    description={card.description}
                />
            ))}
        </div>
    );
}

export default Work;