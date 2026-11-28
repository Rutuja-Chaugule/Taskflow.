
function ProgressBar({completed, total}){
    const percentage = 
    total > 0 ? Math.round ((completed/total)*100)
    : 0

    return (
        <div className="progress-bar">
            <div className="progress-header">
                <h3> Overall Progress</h3>
                <p>Your task completion status</p>
            </div>

            <h2>{percentage}%</h2>

            <div className="progress-track">
                <div className="progress-fill"
                style={{width: `${percentage}`}}/>                 
            </div>

            <p className="progress-caption">
                {completed} out of {total} tasks completed
            </p>
        </div>
        
    );
}

export default ProgressBar;