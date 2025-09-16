import Navbar from "@/components/Navbar/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";
import Head from "next/head";
import Footer from "@/components/Footer/Footer";
import LogoutConfirmationModal from "@/components/LogoutConfirmationModal";
  
export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>LabelsBank - Empowering E-Commerce with Smart Labels</title>
        <meta name="description" content="Get flat rate shipping labels" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <AuthProvider>
        <Navbar />
        <div>
          <Component {...pageProps} />
          <LogoutConfirmationModal />
        </div>
        <Footer />
        <Toaster />
      </AuthProvider>
    </>
  );
}
