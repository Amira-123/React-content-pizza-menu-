
import './App.css';
import { pizzaData } from './data';

interface pizzaObj {
  name: string;
  photoName: string;
  ingredients: string;
  price: number;
}



function App(){
  return (
    <div className='container'>
      <Header/>
      <Menu/>
      <Footer/>
    </div> 
  )
}

function Header(){
   return( 
    //const style = {color:"red",fontSize:"48px",textTransform:"uppercase",textAlign:"center"};
    <div>

  <header className='header'>
   
      <h1> Fast React Pizza Co</h1>
      
  </header>

    </div>
   )
}

function Pizza(props:pizzaObj){
  return (
    <li className='pizza'>
      <img src={`/assets/${props.photoName}`} alt={props.name}/>
      <div>
        <h3>{props.name}</h3>
        <p>{props.ingredients}</p>
        <span>{props.price}</span>
      </div>
    </li>
)
}


function Menu(){
  return ( 
  <main className='menu'>
    <h2>Our Menu</h2>

  {/* <ul className='pizzas'>
     {pizzaData.map((pizza) => 
     <Pizza 
      name={pizza.name}
      photoName={`/assets/${pizza.photoName}`}
      ingredients={pizza.ingredients}
      price={pizza.price}
     /> 
     )}
  </ul> */}
  <ul className='pizzas'>
     {pizzaData.map((pizza) => 
     <Pizza {...pizza} key={pizza.name}/> 
     )}
  </ul>


    {/* <Pizza name="pizza special" 
      ingredients="Bread with italian olive oil and rosemary" 
      price={10}
      photoName="/assets/pizzas/funghi.jpg"
    />

     <Pizza name="pizza special" ingredients="Bread with italian olive oil and rosemary" 
    price={12}
    photoName="/assets/pizzas/funghi.jpg"/> */}
    
  </main>)
}

function Footer(){
  const hour = new Date().getHours();
  const openHour =12;
  const closHour = 22;
  const isOpen = hour >= openHour && hour <= closHour;
  // if(hour >= openHour && hour <= closHour){
  //   alert("we are currently open 😘");
  // }
  // else{
  //   alert("sorry we are closed 😊");
  // }
 return (
  <footer className='footer'>
    {/* {new Date().toLocaleTimeString()} {isOpen ? "We are currently open 😘" : "Sorry, we are closed 😊"} */}

    {isOpen && 
    <div className='order'>
      <p>open</p>
    </div>}
  </footer>
);
}


export default App
