import WelcomeSection from "../components/Dashboard/WelcomeSection";
import Statcard from "../components/Dashboard/StatCard";
import ProgressBar from "../components/Dashboard/ProgressBar";
import QuickAccess from "../components/Dashboard/QuickAccess";
import TaskOverview from "../components/Dashboard/TaskOverview";

import { useTasks } from "../Context/TaskContext";
import "../css/DashBoard.css";

function Dashboard() {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const dashboardStats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: "layers",
      color: "purple",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: "check",
      color: "green",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: "clock",
      color: "orange",
    },
  ];

  const pendingTaskList = tasks.filter(
    (task) => !task.completed
  );

  return (
    <div className="dashboard">
      <WelcomeSection />

      <div className="stats-grid">
        {dashboardStats.map((stat) => (
          <Statcard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      <ProgressBar
        completed={completedTasks}
        total={totalTasks}
      />

      <TaskOverview tasks={pendingTaskList} />

      <QuickAccess />
    </div>
  );
}

export default Dashboard;