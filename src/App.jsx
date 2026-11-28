import { BrowserRouter, Route, Routes } from "react-router-dom";

import MainLayout from "./components/Layout/Mainlayout";
import Dashboard from "./Pages/Dashboard";
import Workplace from "./Pages/Workplace";
import { TaskProvider } from "./Context/TaskContext";

function App() {
  console.log("App is rendering");

  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <Dashboard />
              </MainLayout>
            }
          />

          <Route
            path="/workplace"
            element={
              <MainLayout>
                <Workplace />
              </MainLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;