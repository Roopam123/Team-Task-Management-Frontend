import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Snackbar,
    Alert,
} from "@mui/material";

import { createTask } from "../api/taskApi";
import TaskForm from "../components/tasks/TaskForm";

const CreateTask = () => {
    const navigate = useNavigate();

    // Toast notification state
    const [toast, setToast] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    // Create new task
    const handleCreate = async (data) => {
        try {
            await createTask(data);

            setToast({
                open: true,
                message:
                    "Task created successfully",
                severity: "success",
            });

            // Redirect after success message
            setTimeout(() => {
                navigate("/");
            }, 1500);
        } catch (error) {
            console.error(error);

            setToast({
                open: true,
                message:
                    error?.response?.data
                        ?.errors?.[0]?.msg ||
                    "Failed to create task",
                severity: "error",
            });
        }
    };

    return (
        <>
            <div className="edit-page">
                {/* Reusable task form */}
                <TaskForm
                    title="Create Task"
                    onSubmit={
                        handleCreate
                    }
                    defaultValues={{
                        title: "",
                        description:
                            "",
                        status:
                            "Pending",
                        priority:
                            "Medium",
                        due_date: "",
                    }}
                />
            </div>

            {/* Success/Error notification */}
            <Snackbar
                open={toast.open}
                autoHideDuration={
                    3000
                }
                onClose={() =>
                    setToast(
                        (prev) => ({
                            ...prev,
                            open: false,
                        })
                    )
                }
            >
                <Alert
                    severity={
                        toast.severity
                    }
                    variant="filled"
                >
                    {toast.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default CreateTask;