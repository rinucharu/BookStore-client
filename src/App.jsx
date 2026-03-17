import { Route, Routes } from "react-router-dom";
import "./App.css";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import PNF from "./components/PNF";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Contacts from "./pages/Contacts";
import CareerPage from "./pages/CareerPage";
import AdminBooks from "./admin/pages/AdminBooks";
import AdminCareers from "./admin/pages/AdminCareers";
import AdminHome from "./admin/pages/AdminHome";
import AdminSetting from "./admin/pages/AdminSetting";
import ProfilePage from "./pages/ProfilePage";
import AllBooks from "./pages/AllBooks";
import ViewBooks from "./pages/ViewBooks";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentFailed from "./components/PaymentFailed";

function App() {
  const [isShowLanding, setisShowLanding] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setisShowLanding(true);
    }, 1000);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={isShowLanding ? <Landing /> : <Loader />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/careers" element={<CareerPage/>}/>
        <Route path="/contact" element={<Contacts/>}/>
        <Route path="/profile" element={<ProfilePage/>}/>
        <Route path="/my-book" element={<AllBooks/>}/>
        <Route path="/payment-success" element={<PaymentSuccess/>}/>
        <Route path="payment-failed" element={<PaymentFailed/>}/>
        {/* route params */}
        <Route path="/view-books/:id" element={<ViewBooks/>}/>

        <Route path="/admin-books" element={<AdminBooks/>}/>
        <Route path="/admin-careers" element={<AdminCareers/>}/>
        <Route path="/admin-home" element={<AdminHome/>}/>
        <Route path="/admin-settings" element={<AdminSetting/>}/>
        <Route path="*" element={<PNF />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
