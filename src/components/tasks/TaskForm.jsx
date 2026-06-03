import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
    TextField,
    Button,
    MenuItem,
    Paper,
    Typography,
    Stack,
} from "@mui/material";

import {
    STATUS_OPTIONS,
    PRIORITY_OPTIONS,
} from "../../constants";

const TaskForm = ({
    onSubmit,
    defaultValues,
    title
}) => {
    const navigate = useNavigate();

    // Today's date for default due date
    const today = new Date()
        .toISOString()
        .split("T")[0];

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            status: "Pending",
            priority: "Medium",
            due_date: today,
        },
    });

    // Fill form when editing an existing task
    useEffect(() => {
        if (defaultValues) {
            reset({
                title: defaultValues.title || "",
                description:
                    defaultValues.description ||
                    "",
                status:
                    defaultValues.status ||
                    "Pending",
                priority:
                    defaultValues.priority ||
                    "Medium",
                due_date:
                    defaultValues.due_date
                        ? defaultValues.due_date
                            .split("T")[0]
                        : today,
            });
        }
    }, [defaultValues, reset, today]);

    // Handle form submit
    const submitHandler = (data) => {
        const payload = {
            ...data,
            status: data.status.trim(),
            priority:
                data.priority.trim(),
        };

        // Debugging purpose
        console.log(
            "Submitting Payload:",
            payload
        );

        onSubmit(payload);
    };

    return (
        <Paper
            elevation={4}
            className="task-form-card"
        >
            {/* Form heading */}
            <Typography
                variant="h5"
                className="form-title"
            >
                {title}
            </Typography>

            <form
                onSubmit={handleSubmit(
                    submitHandler
                )}
            >
                <Stack spacing={3}>
                    {/* Task title input */}
                    <TextField
                        label="Task Title"
                        fullWidth
                        {...register(
                            "title",
                            {
                                required:
                                    "Title required",
                                minLength:
                                {
                                    value: 3,
                                    message:
                                        "Minimum 3 characters",
                                },
                            }
                        )}
                        error={
                            !!errors.title
                        }
                        helperText={
                            errors.title
                                ?.message
                        }
                    />

                    {/* Task description input */}
                    <TextField
                        label="Description"
                        multiline
                        rows={4}
                        fullWidth
                        {...register(
                            "description",
                            {
                                required:
                                    "Description required",
                            }
                        )}
                        error={
                            !!errors.description
                        }
                        helperText={
                            errors
                                .description
                                ?.message
                        }
                    />

                    {/* Status dropdown */}
                    <TextField
                        select
                        label="Status"
                        fullWidth
                        defaultValue="Pending"
                        SelectProps={{
                            native: false,
                        }}
                        {...register(
                            "status",
                            {
                                required:
                                    "Status required",
                            }
                        )}
                    >
                        {STATUS_OPTIONS.map(
                            (
                                option
                            ) => (
                                <MenuItem
                                    key={
                                        option
                                    }
                                    value={
                                        option
                                    }
                                >
                                    {option}
                                </MenuItem>
                            )
                        )}
                    </TextField>

                    {/* Priority dropdown */}
                    <TextField
                        select
                        label="Priority"
                        fullWidth
                        defaultValue="Medium"
                        SelectProps={{
                            native: false,
                        }}
                        {...register(
                            "priority",
                            {
                                required:
                                    "Priority required",
                            }
                        )}
                    >
                        {PRIORITY_OPTIONS.map(
                            (
                                option
                            ) => (
                                <MenuItem
                                    key={
                                        option
                                    }
                                    value={
                                        option
                                    }
                                >
                                    {option}
                                </MenuItem>
                            )
                        )}
                    </TextField>

                    {/* Due date field */}
                    <TextField
                        label="Due Date"
                        type="date"
                        fullWidth
                        InputLabelProps={{
                            shrink: true,
                        }}
                        {...register(
                            "due_date",
                            {
                                required:
                                    "Due date required",
                            }
                        )}
                        error={
                            !!errors.due_date
                        }
                        helperText={
                            errors
                                .due_date
                                ?.message
                        }
                    />

                    {/* Action buttons */}
                    <div
                        className="form-actions"
                        style={{
                            display:
                                "flex",
                            gap: "10px",
                        }}
                    >
                        {/* Go back to previous page */}
                        <Button
                            variant="outlined"
                            type="button"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </Button>

                        {/* Submit form */}
                        <Button
                            variant="contained"
                            type="submit"
                        >
                            Save Task
                        </Button>
                    </div>
                </Stack>
            </form>
        </Paper>
    );
};

export default TaskForm;