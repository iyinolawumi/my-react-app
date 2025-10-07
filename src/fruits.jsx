import Shit from './shit.jsx'
import Array from './Array.jsx'

// function Fruit (props)
function Fruit({bestFruit, worstFruit, okFruit}) {
    let x = 5;

    const vehicle = ["CAMRY", "BAJAJ", "FORD"];
    // let y = "apple";
    //if (x>10){
     // y = "banana"
    //}
    //console.log(props);
    

return(<>
    <h1>{x<10 ? "I love banana" : "I love apple"} </h1>
    <h2>{x>10 ? "I love banana" : "I love apple"} </h2>
    <p>My best fruit is {bestFruit} </p>
    <p>My worst fruit is {worstFruit} </p>
    <p>I am okay with {okFruit} </p>
    <Array vehicle = {vehicle} />
    <Shit />
    </>
);

}

export default Fruit