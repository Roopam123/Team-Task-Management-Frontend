import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Paper,
    Button
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import TaskTable from "../components/tasks/TaskTable";
import TaskFilters from "../components/tasks/TaskFilters";
import Loader from "../components/common/Loader";
import "../../src/styles/dashboard.css";

const API_URL = "http://localhost:5000/api/tasks";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            setLoading(true);

            const params = {};

            if (search?.trim()) params.search = search.trim();
            if (status?.trim()) params.status = status;
            if (priority?.trim()) params.priority = priority;

            const response = await axios.get(API_URL, {
                params,
            });

            setTasks(
                response?.data?.data?.tasks || []
            );
        } catch (error) {
            console.error(error);
            setTasks([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [search, status, priority]);

    return (
        <Container maxWidth="xl" sx={{ mt: 4 }}>

            <div className="dashboard-header">
                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Task Management Portal
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => navigate("/create")}
                >
                    New Task
                </Button>
            </div>

            <Grid
                container
                spacing={3}
                sx={{ mb: 4 }}
            >
                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary">
                                Total Tasks
                            </Typography>

                            <Typography variant="h4">
                                {tasks.length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary">
                                Pending
                            </Typography>

                            <Typography variant="h4">
                                {
                                    tasks.filter(
                                        (t) =>
                                            t.status ===
                                            "Pending"
                                    ).length
                                }
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary">
                                Completed
                            </Typography>

                            <Typography variant="h4">
                                {
                                    tasks.filter(
                                        (t) =>
                                            t.status ===
                                            "Completed"
                                    ).length
                                }
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Paper
                elevation={3}
                className="filter-paper"
            >
                <TaskFilters
                    search={search}
                    setSearch={setSearch}
                    status={status}
                    setStatus={setStatus}
                    priority={priority}
                    setPriority={setPriority}
                />
            </Paper>

            <Paper
                elevation={3}
                className="table-paper"
            >
                {loading ? (
                    <Loader />
                ) : (
                    <TaskTable
                        tasks={tasks}
                        onDelete={(id) =>
                            console.log(id)
                        }
                    />
                )}
            </Paper>

        </Container>
    );
};

export default Dashboard;