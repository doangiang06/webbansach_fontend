import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItemModel } from "../models/CartItemModel";

interface CartContextType {
  cartItems: CartItemModel[];
  addToCart: (item: CartItemModel) => void;
  removeFromCart: (maSach: number) => void;
  updateQuantity: (maSach: number, soLuong: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Khởi tạo state từ LocalStorage (nếu có)
  const [cartItems, setCartItems] = useState<CartItemModel[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Mỗi khi giỏ hàng thay đổi, tự động lưu lại vào LocalStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Thêm vào giỏ
  const addToCart = (item: CartItemModel) => {
    setCartItems((prev) => {
      const existingItem = prev.find((x) => x.maSach === item.maSach);
      if (existingItem) {
        // Nếu có rồi thì cộng dồn số lượng
        return prev.map((x) =>
          x.maSach === item.maSach
            ? { ...x, soLuong: x.soLuong + item.soLuong }
            : x,
        );
      }
      // Nếu chưa có thì thêm mới
      return [...prev, item];
    });
  };

  // Xóa 1 sản phẩm khỏi giỏ
  const removeFromCart = (maSach: number) => {
    setCartItems((prev) => prev.filter((x) => x.maSach !== maSach));
  };

  // Cập nhật số lượng (khi bấm + hoặc -)
  const updateQuantity = (maSach: number, soLuong: number) => {
    if (soLuong < 1) return;
    setCartItems((prev) =>
      prev.map((x) => (x.maSach === maSach ? { ...x, soLuong } : x)),
    );
  };

  // Xóa sạch giỏ
  const clearCart = () => setCartItems([]);

  // Tính tổng số lượng và tổng tiền
  const cartCount = cartItems.reduce((total, item) => total + item.soLuong, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.giaBan * item.soLuong,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook custom để dùng cho gọn
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context)
    throw new Error("useCart phải được dùng bên trong CartProvider");
  return context;
};
