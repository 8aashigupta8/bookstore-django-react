import React, { useEffect, useState, useContext } from 'react';
import { Container, Typography, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, TextField, Box } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    
    const [form, setForm] = useState({ title: '', author: '', isbn: '', price: '', stock: '' });

    useEffect(() => {
        if (!user || user.role !== 'Admin') {
            navigate('/');
            return;
        }
        fetchBooks();
    }, [user, navigate]);

    const fetchBooks = () => {
        api.get('books/')
            .then(res => setBooks(res.data.results || res.data))
            .catch(err => console.error(err));
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleAddBook = async (e) => {
        e.preventDefault();
        try {
            await api.post('books/', form);
            setForm({ title: '', author: '', isbn: '', price: '', stock: '' });
            fetchBooks();
        } catch (err) {
            console.error('Error adding book', err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`books/${id}/`);
            fetchBooks();
        } catch (err) {
            console.error('Error deleting book', err);
        }
    };

    if (!user || user.role !== 'Admin') return null;

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Admin Dashboard - Manage Books</Typography>
            
            <Box component="form" onSubmit={handleAddBook} sx={{ mb: 4, display: 'flex', gap: 2 }}>
                <TextField name="title" label="Title" value={form.title} onChange={handleChange} required />
                <TextField name="author" label="Author" value={form.author} onChange={handleChange} required />
                <TextField name="isbn" label="ISBN" value={form.isbn} onChange={handleChange} required />
                <TextField name="price" type="number" step="0.01" label="Price" value={form.price} onChange={handleChange} required />
                <TextField name="stock" type="number" label="Stock" value={form.stock} onChange={handleChange} required />
                <Button type="submit" variant="contained" color="primary">Add Book</Button>
            </Box>

            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Author</TableCell>
                            <TableCell>Stock</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {books.map((book) => (
                            <TableRow key={book.id}>
                                <TableCell>{book.id}</TableCell>
                                <TableCell>{book.title}</TableCell>
                                <TableCell>{book.author}</TableCell>
                                <TableCell>{book.stock}</TableCell>
                                <TableCell>${book.price}</TableCell>
                                <TableCell>
                                    <Button color="error" onClick={() => handleDelete(book.id)}>Delete</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
};

export default AdminDashboard;
