// src/components/ParkingLotCard.jsx
import React from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PaymentIcon from '@mui/icons-material/Payment';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import {isAdmin} from "../utils/jwtUtils.js";

const ParkingLotCard = ({ lot, onReserveNow, onReserveAndPay, onEdit, onDelete }) => {
    const isAdminUser = isAdmin();
    return (
        <Card
            sx={{
                boxShadow: 3,
                borderRadius: 3,
                padding: 2,
                backgroundColor: 'white',
                fontFamily: "'Poppins', sans-serif",
                transition: 'all 0.3s ease',
                '&:hover': {
                    boxShadow: 6,
                    backgroundColor: '#f0f8ff',
                },
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        fontSize: '1.25rem',
                        color: '#1e40af',
                        marginBottom: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: "'Poppins', sans-serif",
                    }}
                >
                    <DirectionsCarIcon sx={{ marginRight: '0.5rem' }} />
                    {lot.name}
                </Typography>

                <Typography sx={{ fontSize: '0.95rem', color: '#1e293b', fontFamily: "'Poppins', sans-serif" }}>
                    📍 {lot.address}
                </Typography>
                <Typography sx={{ fontSize: '0.95rem', color: '#1e293b', fontFamily: "'Poppins', sans-serif" }}>
                    💰 {lot.pricePerHour} ден / hour
                </Typography>
                <Typography sx={{ fontSize: '0.95rem', color: '#1e293b', marginBottom: '1rem', fontFamily: "'Poppins', sans-serif" }}>
                    🅿️ Available Spots: {lot.availableSpots}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {isAdminUser && (
                        <>
                            <Button onClick={onEdit} color="warning">Edit</Button>
                            <Button onClick={onDelete} color="error">Delete</Button>
                        </>
                    )}
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={onReserveNow}
                        startIcon={<PaymentIcon />}
                        sx={{
                            flexGrow: 1,
                            fontFamily: "'Poppins', sans-serif",
                            textTransform: 'none',
                        }}
                    >
                        Pay Later
                    </Button>

                    <Button
                        variant="contained"
                        color="success"
                        onClick={onReserveAndPay}
                        startIcon={<CreditCardIcon />}
                        sx={{
                            flexGrow: 1,
                            fontFamily: "'Poppins', sans-serif",
                            textTransform: 'none',
                        }}
                    >
                        Pay Now
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ParkingLotCard;
