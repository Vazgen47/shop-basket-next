import { Geist, Geist_Mono } from "next/font/google";
import ProductProvider from "@/contexts/ProductContext";
import SidebarProvider from "@/contexts/SidebarContext";
import CartProvider from "@/contexts/CartContext";
import Header from "@/components/header";
import Basket from "@/components/basket";
import "./globals.css";

const geistSans = Geist({
  variable: "--geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Amazon",
};

export default function RootLayout({ children }) {
  return (
    <CartProvider>
      <SidebarProvider>
        <ProductProvider>
          <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable}`}>
              <Header />
              <Basket />
              {children}
            </body>
          </html>
        </ProductProvider>
      </SidebarProvider>
    </CartProvider>
  );
}
