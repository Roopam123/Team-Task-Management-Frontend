import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const ConfirmModal = ({
    show,
    onConfirm,
    onCancel,
}) => {
    return (
        <Dialog
            open={show}
            onClose={onCancel}
            maxWidth="xs"
            fullWidth
        >
            <DialogTitle
                sx={{
                    display:
                        "flex",
                    alignItems:
                        "center",
                    gap: 1,
                    color:
                        "#d32f2f",
                    fontWeight:
                        700,
                }}
            >
                <DeleteIcon />
                Delete Task
            </DialogTitle>

            <DialogContent>
                <Typography>
                    Are you sure
                    you want to
                    delete this
                    task?
                </Typography>

                <Typography
                    mt={2}
                    variant="body2"
                    color="text.secondary"
                >
                    This action
                    cannot be
                    undone.
                </Typography>
            </DialogContent>

            <DialogActions
                sx={{
                    p: 2,
                }}
            >
                <Button
                    onClick={
                        onCancel
                    }
                    variant="outlined"
                >
                    Cancel
                </Button>

                <Button
                    onClick={
                        onConfirm
                    }
                    variant="contained"
                    color="error"
                    startIcon={
                        <DeleteIcon />
                    }
                >
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ConfirmModal;