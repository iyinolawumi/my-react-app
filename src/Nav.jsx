import { Link } from "react-router-dom"
function Nav (){

return (
    <div>
        <nav>
            {/* <a href="/home">Home page</a>
            <a href="/About">About page</a>
            <a href="/Contact">Contact page</a> */}
            <Link to="/home">Home</Link> 
        <Link to="/about">About</Link> 
        <Link to="/contact">Contact</Link>
        </nav>
    </div>
)
}
export default Nav