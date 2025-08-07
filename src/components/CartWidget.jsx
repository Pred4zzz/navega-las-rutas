import React from 'react';
import { ShoppingCart } from 'lucide-react';

function CartWidget() {
  return (
    <div className="d-flex align-items-center">
      <ShoppingCart size={24} />
      <span className="ml-2"></span>
    </div>
  );
}

export default CartWidget;
