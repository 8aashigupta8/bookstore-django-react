import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Badge } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
                    Bookstore
                </Typography>
                
                <Button color="inherit" component={Link} to="/">Home</Button>
                <Button color="inherit" component={Link} to="/cart">
                    <Badge badgeContent={cartCount} color="secondary">
                        Cart
                    </Badge>
                </Button>

                {user ? (
                    <>
                        <Button color="inherit" component={Link} to="/orders">Orders</Button>
                        {user.role === 'Admin' && (
                            <Button color="inherit" component={Link} to="/admin">Admin</Button>
                        )}
                        <Button color="inherit" onClick={handleLogout}>Logout ({user.username})</Button>
                    </>
                ) : (
                    <>
                        <Button color="inherit" component={Link} to="/login">Login</Button>
                        <Button color="inherit" component={Link} to="/register">Register</Button>
                    </>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
