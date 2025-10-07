function Array({ vehicle }) {

let [car, bike, truck] = vehicle;

   return <>
   <ul>
      <li> A car type is a {car}</li>
      <li>A motorcycle type is a {bike}</li>
      <li>A truck type is a {truck}</li>
    </ul>
   </> 
};
export default Array