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
import ConfirmModal from "../components/common/ConfirmModal";
import BASE_URL from "../utils/api";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState(null);

    // Fetch tasks based on current filters
    const fetchTasks = async () => {
        try {
            setLoading(true);

            const params = {};

            if (search?.trim()) params.search = search.trim();
            if (status?.trim()) params.status = status;
            if (priority?.trim()) params.priority = priority;

            const response = await axios.get(`${BASE_URL}/tasks`, {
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

    // Open delete confirmation modal
    const handleDeleteClick = (id) => {
        setSelectedTaskId(id);
        setOpenDeleteModal(true);
    };

    // Delete selected task
    const handleDeleteConfirm = async () => {
        try {
            await axios.delete(`${BASE_URL}/tasks/${selectedTaskId}`);

            setTasks((prev) =>
                prev.filter(
                    (task) =>
                        task.id !== selectedTaskId
                )
            );

            setOpenDeleteModal(false);
            setSelectedTaskId(null);
        } catch (error) {
            console.error(error);
        }
    };

    // Close delete modal
    const handleDeleteCancel = () => {
        setOpenDeleteModal(false);
        setSelectedTaskId(null);
    };

    // Reload tasks when filters change
    useEffect(() => {
        fetchTasks();
    }, [search, status, priority]);

    return (
        <Container maxWidth="xl" sx={{ mt: 4 }}>

            {/* Dashboard header */}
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

            {/* Task summary cards */}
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

            {/* Filters section */}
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

            {/* Tasks table */}
            <Paper
                elevation={3}
                className="table-paper"
            >
                {loading ? (
                    <Loader />
                ) : (
                    <TaskTable
                        tasks={tasks}
                        onDelete={handleDeleteClick}
                    />
                )}
            </Paper>

            {/* Delete confirmation modal */}
            <ConfirmModal
                show={openDeleteModal}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
            />
        </Container>
    );
};

export default Dashboard;