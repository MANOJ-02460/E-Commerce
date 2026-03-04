import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

const UserLayout = () => {
  return (
    <>
    <ScrollToTop/>
      <Navbar />
<div className="min-h-screen lg:mt-30">
        <Outlet />
        </div>
      <Footer />
    </>
  );
};

export default UserLayout;
