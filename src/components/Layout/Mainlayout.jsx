import SideBar from "./Sidebar";
import NavBar from "./Navbar";
import '../../css/Mainlayout.css'

function MainLayout({children}){
    console.log("MainLayout is rendering");
    
    return(

        <div className="main-layout">

            <SideBar/>

            <div className="main-content">
                <NavBar/>

            <main className="page-content">
               {children}
            </main>
            </div>
        </div>
    );
}

export default MainLayout;