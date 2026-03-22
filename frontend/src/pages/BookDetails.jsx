import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Button, Card, CardContent } from '@mui/material';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';

const BookDetails = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        api.get(`books/${id}/`)
            .then(res => setBook(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!book) return <Typography>Loading...</Typography>;

    return (
        <Container sx={{ mt: 4 }}>
            <Card>
                <CardContent>
                    <Typography variant="h4">{book.title}</Typography>
                    <Typography variant="h6" color="textSecondary">by {book.author}</Typography>
                    <Typography variant="body1" sx={{ mt: 2 }}>ISBN: {book.isbn}</Typography>
                    <Typography variant="h5" color="primary" sx={{ mt: 2 }}>${book.price}</Typography>
                    <Typography variant="body2" color={book.stock > 0 ? 'textSecondary' : 'error'}>
                        {book.stock > 0 ? `${book.stock} left in stock` : 'Out of stock'}
                    </Typography>
                    <Button 
                        variant="contained" 
                        color="primary" 
                        sx={{ mt: 3 }}
                        disabled={book.stock <= 0}
                        onClick={() => addToCart(book)}
                    >
                        Add to Cart
                    </Button>
                </CardContent>
            </Card>
        </Container>
    );
};

export default BookDetails;
