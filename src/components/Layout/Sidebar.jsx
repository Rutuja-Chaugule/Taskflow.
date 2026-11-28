import { NavLink } from "react-router-dom";
import { LayoutDashboard, BriefcaseBusiness,GraduationCap } from "lucide-react";
import '../../css/Sidebar.css'

function SideBar(){
    return(
        <aside className="SideBar">
            <div className="logo">
                <h2>TaskFlow<span>.</span></h2>
                <p>STUDENT WORKPLACE</p>
            </div>

            <div className="SideBar-menu">
                <NavLink to={'/'} className="navLink">
                <LayoutDashboard size={19}></LayoutDashboard>
                Dashboard
                </NavLink>

                <NavLink to="/workplace" className="navLink">
                <BriefcaseBusiness size={19} />
                My Workplace
                </NavLink>
            </div>

            <div className="SideBar-bottom">
                <GraduationCap size={20}></GraduationCap>
                <p>One task at a time</p>
            </div>

        </aside>
    );
}

export default SideBar;