import { ProductsProvider } from "@/Components/Resources/ProductsContext";
import { CartProvider } from "@/Components/Resources/CartContext";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";


import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProductsProvider>
          <CartProvider>   
            <Navbar />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </ProductsProvider>
      </body>
    </html>
  );
}