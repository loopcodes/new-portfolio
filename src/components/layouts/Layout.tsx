import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
// import Footer from "./Footer";
import ScrollToTop from "@/components/common/ScrollToTop";
import ScrollToHash from "@/components/common/ScrollToHash";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <ScrollToHash />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      {/* <Footer /> */}
    </>
  );
}