import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Food from './components/Food.jsx'
import Card from './components/Card.jsx'
import InterestCard from './components/InterestCard.jsx'
import AboutMeCard from './components/AboutMeCard.jsx'

function App() {

  const yourName = "Lucas";

  const currentYear = 2026;

  const color = "purple";


  return (

    <div>

      <Header />
    <main>
      <h2>Welcome to my website!</h2>
      <Card />
      <InterestCard />
      <AboutMeCard />
      <Food />
    </main>
    <Footer />

    

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I'm learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <ul>
        <li>Dynamic Webpages</li>
        <li style={{ color: color }}>Cool frontends</li>
        <li>Animated elements</li>
      </ul>

      {/* <img src="./src/assets/hero.png" alt="Hero Image"></img> */}
    </div>

  );

}


export default App;
