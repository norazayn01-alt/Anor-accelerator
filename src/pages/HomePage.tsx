// src/pages/HomePage.tsx
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Advantages from "../components/Advantages";
import Steps from "../components/Steps";
import ProductList from "../components/ProductList";
import Facts from "../components/Facts";
import DownloadApp from "../components/DownloadApp";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      <main className="container mx-auto px-4">
        <Hero />
        <Advantages />
        <Steps />
        <ProductList />
        <Facts />
        <DownloadApp />
        <Banner />
        <Footer />
      </main>
    </div>
  );
}
