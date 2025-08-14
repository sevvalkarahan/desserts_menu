import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { CiCircleCheck } from "react-icons/ci";


const OrderConfirm = ({ open, onClose }) => {

    return (
        <Modal
            open={open}
            onClose={onClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={{
                position: "absolute", top: "50%", left: "50%", transform: 'translate(-50%, -50%)', width: 400,
                bgcolor: 'background.paper',
                boxShadow: 24,
                p: 4, borderRadius: "10px"
            }}>

                <Typography id="modal-modal-title" variant="h6" component="h2">
                    Order Confirmed!
                </Typography>
                <Typography id="modal-modal-title" component="span" className='text-gray-400' sx={{ fontSize: "12px" }}>
                    We hope you enjoy your food!
                </Typography>
                <CiCircleCheck className='text-green-400 text-3xl mt-5 font-extrabold flex justify-self-center' />
                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                    Your order has been received.
                </Typography>
                <Button
                    onClick={onClose}
                    variant="contained"
                    sx={{ mt: 2, width: "100%", backgroundColor: "#c35836" }}
                >
                    Close
                </Button>
            </Box>
        </Modal>
    );
}

export default OrderConfirm

