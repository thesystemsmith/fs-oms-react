import { Link } from "react-router-dom"

function Navbar() {
    return (
        //container for navigation links
        //no css yet, will add in index.css
        <nav>
            <span>order management system</span>
            <Link to='/products'>Products</Link>
            <Link to='/orders'>Orders</Link>
            <Link to='/inventory'>Inventory</Link>
        </nav>
    )
}

export default Navbar