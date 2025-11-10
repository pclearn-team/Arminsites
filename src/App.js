import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./landing/navbar/appbar1";
import LandingPage from "./landing/main page/main";
import LoginSignupFlip from "./landing/LoginSignupFlip";
import Auth from "./landing/Auth";
import ForgotPassword from "./landing/ForgotPassword";
import "./style.css"
import CoursePage from "./landing/course page";
import BlogApp from "./landing/postat";
import Footer from "./landing/footer/ffootterr";
import ProgrammingJourneyDark from "./landing/course ma";
import JsTutorialText from "./landing/matn";
import ExerciseEditor from "./editor";
export default function App() {
  return (
    <div>
      {/* نوار بالا همیشه ثابت */}
      <Navbar />

      {/* مسیرها */}
      <Routes>
        {/* صفحه اصلی */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/journey" element={<ProgrammingJourneyDark />} />
        {/* ورود و ثبت‌نام در صفحات جدا */}
        <Route path="/login" element={<LoginSignupFlip mode="login" />} />
        <Route path="/signup" element={<LoginSignupFlip mode="signup" />} />
        <Route path="/newsletter" element={<BlogApp />} />
        {/* سایر صفحات */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/courses" element={<CoursePage />} />
        <Route path="/js-tutorial" element={<JsTutorialText />} />
        <Route path="/exercise/:id" element={<ExerciseEditor />} />
      </Routes>
      <Footer/>
    </div>
  );
}
