function Food(){
    const food = "Pizza";
    const food2 = "Sushi";
    const food3 = "Tacos";


    return (
        <div>
            <h1>My Favorite Foods</h1>
            <ul>
                <li>{food}</li>
                <li>{food2}</li>
                <li>{food3}</li>
                <li>Ice Cream</li>
            </ul>
        </div>
    )
}

export default Food;