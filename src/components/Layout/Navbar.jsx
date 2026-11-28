import { useLocation } from "react-router-dom"; 
import '../../css/Navbar.css'

function NavBar(){
    const location = useLocation();

    const pageTitle = location.pathname === '/'? 
    "Dashboard" :
    "Workplace"

    return(
        <header className="navbar">
            <div>
                <h2>{pageTitle}</h2>
            </div>

            <div className="nav-profile">
                <div className="avatar"><span>S</span></div>

                <div className="profile-details">
                    <h2>Student</h2>

                </div>
            </div>
        </header>
    );
}

export default NavBar;