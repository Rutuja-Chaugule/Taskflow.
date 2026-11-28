import {
    Layers,
    CheckCircle,
    Clock,
} from "lucide-react";


const icons = {
    layers: Layers,
    check: CheckCircle,
    clock: Clock,
}

function StatCard({title, icon, color, value}){
    const Icon = icons[icon];

    return(
    <div className="stat-card">

        <div className={`stat-icon ${color}`}>
            {Icon && <Icon size={23}/>}
        </div>

        <div className="stat-info">
            <p>{title} </p>
            <h2> {value}</h2>

        </div>
    </div>
    );
}
export default StatCard;