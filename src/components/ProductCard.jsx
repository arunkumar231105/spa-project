import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Button from '@mui/material/Button';

// 1. Add 'onAdd' to the props list
const ProductCard = ({ name, price, img, onAdd }) => {
  
  // const handleAddToCart = () => {
  //   alert(`Added ${name} to your cart!`);
    
  //   if (onAdd) {
  //     onAdd(); // This triggers the setCartCount in App.jsx
  //   }
  // };

  const handleAddToCart = () => {

  if (onAdd) {
    onAdd(); // This updates the count AND shows the Toast!
  }
};

  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>{price}</p>
      
      <Button 
        variant="contained" 
        startIcon={<ShoppingCartIcon />} 
        onClick={handleAddToCart} // 3. This triggers the count update
        sx={{ 
          backgroundColor: 'black', 
          borderRadius: '20px',
          '&:hover': { backgroundColor: '#b46868' } 
        }}
      >
        ADD TO CART
      </Button>
    </div>
  );
};

export default ProductCard;