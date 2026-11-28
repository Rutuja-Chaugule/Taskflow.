import { Link } from "react-router-dom";
import {
    CheckSquare,
    BookOpen,
    FolderKanban,
    ArrowRight,
} from "lucide-react"

const shortcuts = [
    {
        title: "My Tasks",
        description: "Organize your daily tasks",
        icon: CheckSquare,
        tab: "tasks",
    },

    {
        title: "Academic Notes",
        description: "Acess your notes",
        icon: BookOpen,
        tab: "notes",
    },

    {
        title: "My Projects",
        description: "Manage your projects",
        icon: FolderKanban,
        tab: "projects",
    },
];

function QuickAccess(){
    return(
        <section className="quick-access">
            <div className="section-heading">
                <div>
                <h3>Quick Access</h3>
                <p>Jump directly to your workplace</p>
                </div>
            </div>

            <div className="quick-access-grid">
                {shortcuts.map((item) => {
                    const Icon = item.icon;
                    return(
                        <Link
                        to={`/workplace? tab =${item.tab}`}
                        className="quick-card"
                        key={item.tab}>
                        
                        <Icon size={23}/>

                        <div>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>

                        <ArrowRight size={18}/>
                        </Link>

                    );
                })}
            </div>
        </section>
    )
}

export default QuickAccess;