import React, { useState, useContext } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(username, email, password);
            navigate('/');
        } catch (err) {
            setError('Registration failed. Username might be taken.');
        }
    };

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Box display="flex" flexDirection="column" alignItems="center">
                <Typography variant="h5">Register</Typography>
                {error && <Typography color="error">{error}</Typography>}
                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
                    <TextField 
                        margin="normal" required fullWidth label="Username" 
                        value={username} onChange={e => setUsername(e.target.value)} 
                    />
                    <TextField 
                        margin="normal" required fullWidth label="Email Address" 
                        value={email} onChange={e => setEmail(e.target.value)} 
                    />
                    <TextField 
                        margin="normal" required fullWidth label="Password" type="password" 
                        value={password} onChange={e => setPassword(e.target.value)} 
                    />
                    <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                        Sign Up
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Register;
