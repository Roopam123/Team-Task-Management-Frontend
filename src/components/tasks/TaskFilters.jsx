import {
    Paper,
    Grid,
    TextField,
    MenuItem,
    InputAdornment,
    Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const TaskFilters = ({
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
}) => {

    // Reset all applied filters
    const handleReset = () => {
        setSearch("");
        setStatus("");
        setPriority("");
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                mb: 3,
                borderRadius: "24px",
                backgroundColor: "#fff",
                boxShadow: "none",
            }}
        >
            <Grid container spacing={2} alignItems="center">

                {/* Search field */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Search Tasks"
                        placeholder="Search by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Grid>

                {/* Status filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <TextField
                        select
                        fullWidth
                        size="small"
                        label="Status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <MenuItem value="">All Status</MenuItem>
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="In Progress">In Progress</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                    </TextField>
                </Grid>

                {/* Priority filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                    <TextField
                        select
                        fullWidth
                        size="small"
                        label="Priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <MenuItem value="">All Priority</MenuItem>
                        <MenuItem value="Low">🟢 Low</MenuItem>
                        <MenuItem value="Medium">🟡 Medium</MenuItem>
                        <MenuItem value="High">🔴 High</MenuItem>
                    </TextField>
                </Grid>

                {/* Reset filters button */}
                <Grid size={{ xs: 12, md: 2 }}>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<RestartAltIcon />}
                        onClick={handleReset}
                        sx={{ height: 40 }}
                    >
                        Reset
                    </Button>
                </Grid>

            </Grid>
        </Paper>
    );
};

export default TaskFilters;