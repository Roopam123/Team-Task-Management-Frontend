import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    Snackbar,
    Alert,
} from "@mui/material";

import {
    getTask,
    updateTask,
} from "../api/taskApi";

import TaskForm from "../components/tasks/TaskForm";

const EditTask = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);

    const [toast, setToast] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    useEffect(() => {
        fetchTask();
    }, [id]);

    const fetchTask = async () => {
        try {
            const response = await getTask(id);

            console.log(
                "Task Loaded:",
                response.data
            );

            setTask(
                response?.data?.data
            );
        } catch (error) {
            console.error(
                "Fetch Error:",
                error
            );

            setToast({
                open: true,
                message:
                    "Failed to load task",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (
        formData
    ) => {
        try {
            console.log(
                "Submitting:",
                formData
            );

            const payload = {
                title:
                    formData.title,
                description:
                    formData.description,
                status:
                    formData.status,
                priority:
                    formData.priority,
                due_date:
                    formData.due_date,
            };

            console.log(
                "Payload:",
                payload
            );

            const response =
                await updateTask(
                    id,
                    payload
                );

            console.log(
                "Update Response:",
                response.data
            );

            setToast({
                open: true,
                message:
                    "Task updated successfully",
                severity: "success",
            });

            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch (error) {
            console.error(
                "Update Error:",
                error
            );

            setToast({
                open: true,
                message:
                    error?.response?.data
                        ?.message ||
                    "Failed to update task",
                severity: "error",
            });
        }
    };

    const handleCloseToast =
        () => {
            setToast(
                (prev) => ({
                    ...prev,
                    open: false,
                })
            );
        };

    if (loading) {
        return (
            <h2>
                Loading Task...
            </h2>
        );
    }

    return (
        <>
            <div className="edit-page">
                <TaskForm
                    title="Edit Task"
                    defaultValues={
                        task
                    }
                    onSubmit={
                        handleUpdate
                    }
                />
            </div>

            <Snackbar
                open={toast.open}
                autoHideDuration={
                    3000
                }
                onClose={
                    handleCloseToast
                }
                anchorOrigin={{
                    vertical:
                        "top",
                    horizontal:
                        "right",
                }}
            >
                <Alert
                    severity={
                        toast.severity
                    }
                    variant="filled"
                    onClose={
                        handleCloseToast
                    }
                >
                    {toast.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default EditTask;