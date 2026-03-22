import React, { useContext, useState } from 'react';
import { Container, Typography, List, ListItem, ListItemText, Button, IconButton, Box } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Cart = () => {
    const { cart, removeFromCart, cartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            // Place orders sequentially for each cart item
            for (let item of cart) {
                await api.post('orders/', { book: item.book.id, quantity: item.quantity });
            }
            clearCart();
            navigate('/orders');
        } catch (err) {
            setError(err.response?.data?.quantity || 'Error placing order. Stock might be insufficient.');
        }
    };

    if (cart.length === 0) return <Container sx={{ mt: 4 }}><Typography>Your cart is empty.</Typography></Container>;

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Shopping Cart</Typography>
            {error && <Typography color="error">{error}</Typography>}
            <List>
                {cart.map((item) => (
                    <ListItem key={item.book.id} secondaryAction={
                        <IconButton edge="end" aria-label="delete" onClick={() => removeFromCart(item.book.id)}>
                            <DeleteIcon />
                        </IconButton>
                    }>
                        <ListItemText 
                            primary={item.book.title} 
                            secondary={`Quantity: ${item.quantity} | Total: $${(item.book.price * item.quantity).toFixed(2)}`} 
                        />
                    </ListItem>
                ))}
            </List>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">Grand Total: ${cartTotal.toFixed(2)}</Typography>
                <Button variant="contained" color="secondary" onClick={handleCheckout}>Checkout</Button>
            </Box>
        </Container>
    );
};

export default Cart;
