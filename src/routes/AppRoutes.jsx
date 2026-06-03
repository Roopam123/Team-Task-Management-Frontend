import {
    Routes,
    Route,
} from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import CreateTask from "../pages/CreateTask";
import EditTask from "../pages/EditTask";

const AppRoutes = () => {
    return (
        <Routes>
            <Route
                path="/"
                element={<Dashboard />}
            />

            <Route
                path="/create"
                element={<CreateTask />}
            />

            <Route
                path="/edit/:id"
                element={<EditTask />}
            />
        </Routes>
    );
};

export default AppRoutes;