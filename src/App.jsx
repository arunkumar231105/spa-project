import { useState } from 'react'; // 1. Import the State tool
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import { Snackbar, Alert } from '@mui/material';

function App() {


  const [cartCount, setCartCount] = useState(0);
  const [open, setOpen] = useState(false);

  const addToCart = (amount = 1) => {
    const n = Math.max(1, Math.floor(Number(amount) || 1));
    setCartCount((prev) => prev + n);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <BrowserRouter>
      <Navbar count={cartCount} />
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity="success" variant="filled">
          Item added to cart successfully!
        </Alert>
      </Snackbar>
      <Routes>
        <Route path="/" element={<Home onAdd={addToCart} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;