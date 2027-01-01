import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider } from "./components/CartProvider";

export const metadata = {
  metadataBase: new URL("https://shopzy.netlify.app"),
  title: {
    default: "Shopzy | Everyday Products, Better Prices",
    template: "%s | Shopzy",
  },
  description:
    "Shopzy is a modern Next.js demo storefront for discovering everyday products.",
  openGraph: {
    type: "website",
    siteName: "Shopzy",
    title: "Shopzy | Everyday Products, Better Prices",
    description: "Discover popular products in a fast, modern storefront.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
