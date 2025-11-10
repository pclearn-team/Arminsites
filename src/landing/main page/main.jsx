import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Fab,
  Tooltip,
} from "@mui/material";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import CodeIcon from "@mui/icons-material/Code";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import AddIcon from "@mui/icons-material/Add";
import ChatIcon from "@mui/icons-material/Chat";
import HelpIcon from "@mui/icons-material/Help";
import SettingsIcon from "@mui/icons-material/Settings";

import ProgrammerImg from "./mm.jpg";

const COLORS = { primary: "#1976D2", accent: "#D27519", dark: "#1a1a1a" };

const courses = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  title: `دوره شماره ${i + 1}`,
  desc: `توضیح کوتاه درباره دوره شماره ${i + 1}`,
}));

export default function LandingPage() {
  const [index, setIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [fabOpen, setFabOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => setIndex((prev) => (prev + 1) % courses.length);
  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + courses.length) % courses.length);

  const responsive = {
    heroTitle: { xs: "1.8rem", sm: "2.2rem", md: "3rem" },
    heroSub: { xs: "1rem", sm: "1.2rem", md: "1.3rem" },
    button: {
      px: { xs: 3, sm: 4, md: 6 },
      py: { xs: 1, sm: 1.5, md: 2 },
      fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
    },
  };

  const fabActions = [
    { icon: <ChatIcon />, name: "چت با پشتیبانی", onClick: () => alert("چت باز شد") },
    { icon: <HelpIcon />, name: "راهنما", onClick: () => alert("راهنما باز شد") },
    { icon: <SettingsIcon />, name: "تنظیمات", onClick: () => alert("تنظیمات باز شد") },
  ];

  return (
      <Box>

      {/* Courses Carousel */}
      <Box sx={{ position: "relative", py: 10, bgcolor: "#f7f9ff" }}>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            mb: 20,
            fontWeight: "bold",
            fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem" },
          }}
        >
          دوره‌های پرطرفدار
        </Typography>

        <Box
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            overflow: "visible",
            height: { xs: 420, sm: 480, md: 500 },
          }}
        >
          <Button
            variant="contained"
            onClick={handlePrev}
            sx={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              borderRadius: "50%",
              width: { xs: 50, sm: 60, md: 70 },
              height: { xs: 50, sm: 60, md: 70 },
              fontSize: { xs: 20, sm: 24, md: 28 },
              bgcolor: COLORS.primary,
              zIndex: 3,
            }}
          >
            ←
          </Button>

          {courses.map((course, i) => {
            let position = i - index;
            if (position > courses.length / 2) position -= courses.length;
            if (position < -courses.length / 2) position += courses.length;

            const scale = i === index ? 1.4 : 1.1;
            const zIndex = i === index ? 3 : 1;
            const opacity = Math.abs(position) > 2 ? 0 : 1;
            const xOffset =
              position * (windowWidth < 600 ? 240 : 340);

            return (
              <motion.div
                key={course.id}
                animate={{ x: xOffset, scale, opacity }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{ position: "absolute", zIndex }}
              >
                <Card
                  sx={{
                    width: { xs: 200, sm: 260, md: 300 },
                    height: { xs: 280, sm: 360, md: 400 },
                    borderRadius: 5,
                    background:
                      "linear-gradient(135deg,#ff6b6b,#feca57,#48dbfb,#1dd1a1,#5f27cd)",
                    backgroundSize: "500% 500%",
                    animation: "gradientMoveCard 10s ease infinite",
                    color: "#fff",
                    boxShadow:
                      i === index
                        ? "0 15px 50px rgba(0,0,0,0.4)"
                        : "0 6px 25px rgba(0,0,0,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <img
                      src={ProgrammerImg}
                      alt="تصویر برنامه‌نویس"
                      style={{
                        width: 100,
                        marginBottom: 20,
                        borderRadius: 10,
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", mb: 1, color: "#fff" }}
                    >
                      {course.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#f0f0f0" }}>
                      {course.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}

          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              borderRadius: "50%",
              width: { xs: 50, sm: 60, md: 70 },
              height: { xs: 50, sm: 60, md: 70 },
              fontSize: { xs: 20, sm: 24, md: 28 },
              bgcolor: COLORS.primary,
              zIndex: 3,
            }}
          >
            →
          </Button>
        </Box>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 12, sm: 16, md: 20 },
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(270deg, #ff6b6b, #feca57, #48dbfb, #1dd1a1, #5f27cd)",
            backgroundSize: "800% 800%",
            animation: "gradientMove 15s ease infinite",
            filter: "blur(100px)",
            opacity: 0.6,
            zIndex: 0,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ position: "relative", zIndex: 2 }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              mb: 6,
              color: "#fff",
              textShadow: "0 5px 20px rgba(0,0,0,0.3)",
              fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.8rem" },
            }}
          >
            آماده‌ای شروع کنی؟
          </Typography>

          <motion.div
            whileHover={{ scale: 1.15, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "tween", duration: 0.4 }}
          >
            <Button
              sx={{
                px: { xs: 4, sm: 6, md: 8 },
                py: { xs: 1, sm: 1.5, md: 2 },
                fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
                fontWeight: "bold",
                borderRadius: "50px",
                color: "#fff",
                background:
                  "linear-gradient(90deg, #ff6b6b, #feca57, #48dbfb, #1dd1a1)",
                backgroundSize: "200% 200%",
                boxShadow: "0 10px 35px rgba(0,0,0,0.35)",
                textTransform: "none",
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: -50,
                  left: -50,
                  width: 200,
                  height: 200,
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  animation: "pulse 2s infinite ease-in-out",
                },
              }}
            >
              همین الان ثبت‌نام کن
            </Button>
          </motion.div>
        </motion.div>
      </Box>


      {/* Floating Action Button – دایره‌ای اصلاح‌شده */}
      <Box
        sx={{
          position: "fixed",
          bottom: 30,
          right: 30,
          width: 60,
          height: 60,
          zIndex: 999,
        }}
      >
        {fabActions.map((action, i) => {
          const total = fabActions.length - 1;
          const angle = (i / total) * (Math.PI / 2); // نیم‌دایره 90 درجه
          const radius = fabOpen ? 100 : 0;

          const x = -radius * Math.cos(angle); // به سمت چپ
          const y = -radius * Math.sin(angle); // به سمت بالا

          return (
            <motion.div
              key={action.name}
              initial={{ x: 0, y: 0, scale: 0 }}
              animate={{ x, y, scale: fabOpen ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ position: "absolute" }}
            >
              <Tooltip title={action.name} placement="left">
                <Fab
                  size="medium"
                  color="secondary"
                  onClick={action.onClick}
                  sx={{ bgcolor: "#1976D2", "&:hover": { bgcolor: "#115293" } }}
                >
                  {action.icon}
                </Fab>
              </Tooltip>
            </motion.div>
          );
        })}

        <Fab
          color="primary"
          onClick={() => setFabOpen(!fabOpen)}
          sx={{ bgcolor: "#D27519", "&:hover": { bgcolor: "#ff8a3d" } }}
        >
          <AddIcon />
        </Fab>
      </Box>
    </Box>
  );
}
