import { DataGrid } from "@mui/x-data-grid";
import { IconButton, Chip, Paper } from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useNavigate } from "react-router-dom";

const TaskTable = ({
    tasks = [],
    onDelete,
}) => {
    const navigate = useNavigate();

    // Status chip color
    const getStatusColor = (status) => {
        switch (status) {
            case "Completed":
                return "success";
            case "In Progress":
                return "warning";
            default:
                return "default";
        }
    };

    // Priority chip color
    const getPriorityColor = (priority) => {
        switch (priority) {
            case "High":
                return "error";
            case "Medium":
                return "warning";
            case "Low":
                return "success";
            default:
                return "default";
        }
    };

    // Table columns configuration
    const columns = [
        {
            field: "title",
            headerName: "Task Title",
            flex: 2,
        },

        {
            field: "status",
            headerName: "Status",
            flex: 1,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color={getStatusColor(
                        params.value
                    )}
                    size="small"
                />
            ),
        },

        {
            field: "priority",
            headerName: "Priority",
            flex: 1,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color={getPriorityColor(
                        params.value
                    )}
                    size="small"
                />
            ),
        },

        {
            field: "due_date",
            headerName: "Due Date",
            flex: 1.5,
            // Format date before displaying
            renderCell: (params) =>
                new Date(
                    params.value
                ).toLocaleDateString(),
        },

        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            flex: 1,
            renderCell: (params) => (
                <>
                    {/* Edit task */}
                    <IconButton
                        color="primary"
                        size="small"
                        onClick={() =>
                            navigate(
                                `/edit/${params.row.id}`
                            )
                        }
                    >
                        <EditIcon />
                    </IconButton>

                    {/* Delete task */}
                    <IconButton
                        color="error"
                        size="small"
                        onClick={() =>
                            onDelete(
                                params.row.id
                            )
                        }
                    >
                        <DeleteIcon />
                    </IconButton>
                </>
            ),
        },
    ];

    return (
        <Paper
            elevation={0}
            sx={{
                p: 4,
                mb: 3,
                borderRadius: "24px",
                backgroundColor: "#fff",
                boxShadow: "none",
            }}
        >
            {/* Tasks data table */}
            <DataGrid
                rows={tasks}
                columns={columns}
                autoHeight
                disableColumnMenu
                disableRowSelectionOnClick
                sx={{
                    border: "none",
                    borderRadius: 0,

                    "& .MuiDataGrid-main": {
                        border: "none",
                    },

                    "& .MuiDataGrid-columnHeaders": {
                        borderRadius: 0,
                        backgroundColor: "#f8fafc",
                        borderBottom: "1px solid #e5e7eb",
                    },

                    "& .MuiDataGrid-footerContainer": {
                        borderTop: "1px solid #e5e7eb",
                    },

                    "& .MuiDataGrid-columnSeparator": {
                        display: "none",
                    },

                    "& .MuiDataGrid-withBorderColor": {
                        borderColor: "transparent",
                    },
                }}
            />
        </Paper>
    );
};

export default TaskTable;