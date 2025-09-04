import React, { useEffect, useState, useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';
import { AuthContext } from '../context/AuthContext';// import AuthContext

const Header = () => {
    const { reservationInfo } = useReservation();
    const { user } = useContext(AuthContext); // get user from AuthContext
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        console.log('Reservation info changed:', reservationInfo);
    }, [reservationInfo]);

    useEffect(() => {
        // If no reservation or already checked in, clear timer
        if (!reservationInfo?.validUntil || reservationInfo?.checkedIn) {
            setTimeLeft('');
            return;
        }

        const interval = setInterval(() => {
            const now = new Date();
            const expiry = new Date(reservationInfo.validUntil);
            const diff = Math.max(0, Math.floor((expiry - now) / 1000));

            const minutes = Math.floor(diff / 60);
            const seconds = diff % 60;
            setTimeLeft(`${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`);
        }, 1000);

        return () => clearInterval(interval);
    }, [reservationInfo]);

    return (
        <AppBar
            position="static"
            elevation={4}
            sx={{
                bgcolor: '#2563eb',
                borderBottom: '4px solid #6366f1',
                fontFamily: 'Poppins, sans-serif',
                paddingX: 2,
            }}
        >
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 700,
                        color: '#ffffff',
                        letterSpacing: 1,
                        fontFamily: 'Poppins, sans-serif',
                    }}
                >
                    eParking Bitola
                </Typography>

                {/* Show timer only if reservation exists AND user NOT checked in */}
                {reservationInfo?.validUntil && !reservationInfo?.checkedIn && timeLeft && (
                    <Typography
                        sx={{
                            fontWeight: 600,
                            color: '#facc15',
                            fontSize: '1rem',
                            fontFamily: 'Poppins, sans-serif',
                        }}
                    >
                        ⏳ Time left: {timeLeft}
                    </Typography>
                )}

                <Box sx={{ display: 'flex', gap: 2, mt: { xs: 1, md: 0 } }}>
                    <Button component={Link} to="/" sx={buttonStyle}>
                        Home
                    </Button>
                    <Button component={Link} to="/parking-lots" sx={buttonStyle}>
                        Parking Lots
                    </Button>

                    {/* Show My Profile only if user is logged in */}
                    {user && (
                        <Button component={Link} to="/my-profile" sx={buttonStyle}>
                            My Profile
                        </Button>
                    )}

                    <Button
                        component={Link}
                        to="/checkin"
                        sx={{
                            fontWeight: 600,
                            fontFamily: 'Poppins, sans-serif',
                            px: 3,
                            py: 1,
                            borderRadius: '30px',
                            backgroundColor: '#10b981',
                            color: '#ffffff',
                            '&:hover': { backgroundColor: '#059669' },
                        }}
                    >
                        🚗 Check-In
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

const buttonStyle = {
    fontWeight: 600,
    fontFamily: 'Poppins, sans-serif',
    px: 3,
    py: 1,
    borderRadius: '30px',
    color: '#ffffff',
    border: '2px solid transparent',
    '&:hover': {
        backgroundColor: '#ffffff',
        color: '#2563eb',
        borderColor: '#2563eb',
    },
};

export default Header;
