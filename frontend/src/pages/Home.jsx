import React, { useEffect, useState, useContext } from 'react';
import { Container, Grid, Card, CardContent, Typography, Button, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';

const Home = () => {
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState('');
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        api.get('books/')
            .then(res => setBooks(res.data.results || res.data))
            .catch(err => console.error(err));
    }, []);

    const filteredBooks = books.filter(b => 
        b.title.toLowerCase().includes(search.toLowerCase()) || 
        b.author.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Books</Typography>
            <TextField 
                label="Search Books" 
                variant="outlined" 
                fullWidth 
                sx={{ mb: 4 }} 
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            <Grid container spacing={4}>
                {filteredBooks.map(book => (
                    <Grid item key={book.id} xs={12} sm={6} md={4}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{book.title}</Typography>
                                <Typography color="textSecondary">by {book.author}</Typography>
                                <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                                    ${book.price}
                                </Typography>
                                <Typography variant="body2" color={book.stock > 0 ? 'textSecondary' : 'error'}>
                                    {book.stock > 0 ? `${book.stock} in stock` : 'Out of stock'}
                                </Typography>
                                <Button 
                                    variant="contained" 
                                    color="primary" 
                                    fullWidth 
                                    sx={{ mt: 2 }}
                                    disabled={book.stock <= 0}
                                    onClick={() => addToCart(book)}
                                >
                                    Add to Cart
                                </Button>
                                <Button 
                                    variant="outlined" 
                                    fullWidth 
                                    sx={{ mt: 1 }}
                                    component={Link}
                                    to={`/book/${book.id}`}
                                >
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default Home;
