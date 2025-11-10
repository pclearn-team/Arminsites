import './navs.css';
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Card,
  Box,
  Button,
  Menu,
  MenuItem,
  Badge,
  IconButton,
  Drawer,
  Avatar,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Person2Icon from "@mui/icons-material/Person2";
import GroupsIcon from "@mui/icons-material/Groups";
import FeedIcon from "@mui/icons-material/Feed";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useTheme } from "@mui/material/styles";
import { useNavigate, useLocation } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import CodeIcon from "@mui/icons-material/Code";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import logo from "./logo.png";

const drawerWidth = 280;
const COLORS = { primary: "#1976D2", accent: "#D27519" };

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const location = useLocation();

  const showHero = location.pathname === "/"; // فقط در صفحه اصلی

  const [open, setOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [anchorCourses, setAnchorCourses] = useState(null);
  const [anchorAbout, setAnchorAbout] = useState(null);
  const [anchorSource, setAnchorSource] = useState(null);
  const [anchorUser, setAnchorUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDrawer = (newOpen) => () => setOpen(newOpen);

  const navButtonStyle = {
    color: "white",
    fontWeight: "bold",
    position: "relative",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "0%",
      height: "3px",
      backgroundColor: "#ff8000",
      transition: "width 0.3s ease",
      borderRadius: "2px",
    },
    "&:hover::after": { width: "100%" },
    transition: "all 0.3s ease",
    fontSize: isMobile ? 12 : 14,
  };

  const notifications = [
    "دوره جدید ری‌اکت اضافه شد",
    "پیام جدید از تیم پشتیبانی",
    "دوره پایتون به‌روزرسانی شد"
  ];

  const userLoggedIn = false;

  return (
    <>
      {/* Background Box */}
      <Box
        sx={{
          position: "relative",
          backgroundImage: `url('https://tse3.mm.bing.net/th/id/OIP.FCL0dpzGau0ZXULyUtRCWgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          pb: showHero ? { xs: 6, md: 8 } : 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 1,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 2 }}>
          <AppBar
            position="static"
            sx={{
              background: "transparent",
              boxShadow: "none",
              px: isMobile ? 1 : 4,
              py: 0.5,
            }}
          >
            <Toolbar
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* لوگو */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <img
                  src={logo}
                  alt="Logo"
                  style={{
                    height: isMobile ? 40 : 60,
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                  onClick={() => navigate("/")}
                />
              </Box>

              {/* دسکتاپ */}
              {!isMobile ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    flexGrow: 1,
                    justifyContent: "flex-end",
                    ml: 4,
                  }}
                >

                  {/* 🔹 دکمه خانه (اضافه‌شده جدید) */}
                  <Button sx={navButtonStyle} onClick={() => navigate("/")}>
                    خانه
                  </Button>

                  <Button sx={navButtonStyle} onClick={() => navigate("/contact")}>
                    تماس
                  </Button>
                  <Button
                    sx={navButtonStyle}
                    onClick={() => navigate("/newsletter")}
                  >
                    خبرنامه
                  </Button>

                  {/* منابع */}
                  <Box>
                    <Button
                      endIcon={<ArrowDropDownIcon />}
                      sx={navButtonStyle}
                      onClick={(e) => setAnchorSource(e.currentTarget)}
                    >
                      منابع
                    </Button>
                    <Menu
                      anchorEl={anchorSource}
                      open={Boolean(anchorSource)}
                      onClose={() => setAnchorSource(null)}
                    >
                      <MenuItem onClick={() => setAnchorSource(null)}>
                        استادان
                      </MenuItem>
                    </Menu>
                  </Box>

                  {/* درباره سایت */}
                  <Box>
                    <Button
                      endIcon={<ArrowDropDownIcon />}
                      sx={navButtonStyle}
                      onClick={(e) => setAnchorAbout(e.currentTarget)}
                    >
                      درباره سایت
                    </Button>
                    <Menu
                      anchorEl={anchorAbout}
                      open={Boolean(anchorAbout)}
                      onClose={() => setAnchorAbout(null)}
                    >
                      <MenuItem onClick={() => setAnchorAbout(null)}>
                        درباره ما
                      </MenuItem>
                      <MenuItem onClick={() => setAnchorAbout(null)}>
                        تیم ما
                      </MenuItem>
                    </Menu>
                  </Box>

                  {/* دوره‌ها */}
                  <Box>
                    <Button
                      endIcon={<ArrowDropDownIcon />}
                      sx={navButtonStyle}
                      onClick={(e) => setAnchorCourses(e.currentTarget)}
                    >
                      دوره‌ها
                    </Button>
                    <Menu
                      anchorEl={anchorCourses}
                      open={Boolean(anchorCourses)}
                      onClose={() => setAnchorCourses(null)}
                    >
                      <MenuItem
                        onClick={() => {
                          setAnchorCourses(null);
                          navigate("/courses");
                        }}
                      >
                        همه
                      </MenuItem>
                      <MenuItem onClick={() => setAnchorCourses(null)}>
                        ری‌اکت
                      </MenuItem>
                      <MenuItem onClick={() => setAnchorCourses(null)}>
                        پایتون
                      </MenuItem>
                      <MenuItem onClick={() => setAnchorCourses(null)}>
                        جاوااسکریپت
                      </MenuItem>
                    </Menu>
                  </Box>

                  {/* نوتیفیکیشن */}
                  <IconButton
                    color="inherit"
                    onClick={() => setShowNotifications(!showNotifications)}
                  >
                    <Badge badgeContent={notifications.length} color="error">
                      <NotificationsIcon />
                    </Badge>
                  </IconButton>

                  {/* ورود و ثبت‌نام */}
                  {!userLoggedIn && (
                    <Box sx={{ display: "flex", gap: 1.5, mx: 2 }}>
                      <Button
                        variant="outlined"
                        sx={{
                          color: "#28a745",
                          border: "2px solid #28a745",
                          fontWeight: "bold",
                          borderRadius: "50px",
                          px: 3,
                          "&:hover": { backgroundColor: "#e6f4ea" },
                        }}
                        onClick={() => navigate("/login")}
                      >
                        ورود
                      </Button>
                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: "#28a745",
                          fontWeight: "bold",
                          borderRadius: "50px",
                          px: 3,
                          "&:hover": { backgroundColor: "#3bc157" },
                        }}
                        onClick={() => navigate("/signup")}
                      >
                        ثبت‌نام
                      </Button>
                    </Box>
                  )}

                  {/* تم */}
                  <IconButton
                    onClick={() => setDarkMode(!darkMode)}
                    color="inherit"
                  >
                    {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
                  </IconButton>
                </Box>
              ) : (
                <IconButton onClick={toggleDrawer(true)} sx={{ color: "white" }}>
                  <MenuIcon />
                </IconButton>
              )}
            </Toolbar>
          </AppBar>

          {/* Hero Section */}
          {showHero && (
            <Box
              sx={{
                textAlign: "center",
                mt: { xs: 6, md: 8 },
                color: "#fff",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  mb: 2,
                  fontSize: { xs: "1.8rem", sm: "2.2rem", md: "3rem" },
                }}
              >
                <Typewriter
                  words={["به PC Learn خوش آمدید"]}
                  loop={1}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  fontWeight: 300,
                  fontSize: { xs: "1rem", sm: "1.2rem", md: "1.3rem" },
                }}
              >
                با بهترین آموزش‌ها مسیر یادگیری برنامه‌نویسی را شروع کن
              </Typography>

              <Button
                variant="contained"
                sx={{
                  bgcolor: COLORS.accent,
                  borderRadius: "50px",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                  ":hover": { bgcolor: "#ff8a3d", transform: "scale(1.05)" },
                  px: { xs: 4, sm: 6, md: 8 },
                  py: { xs: 1, sm: 1.5, md: 2 },
                  fontSize: { xs: "0.9rem", sm: "1rem", md: "1.2rem" },
                }}
              >
                شروع رایگان
              </Button>
            </Box>
          )}
          <Box
                  sx={{
                    display: "flex",
                    gap: 4,
                    justifyContent: "center",
                    flexWrap: "wrap",
                    py: 8,
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: "center",
                  }}
                >
                  {[
                    {
                      icon: <SchoolIcon sx={{ fontSize: 50, color: COLORS.primary }} />,
                      title: "یادگیری پروژه‌محور",
                      text: "آموزش از طریق ساخت پروژه‌های واقعی",
                    },
                    {
                      icon: <CodeIcon sx={{ fontSize: 50, color: COLORS.accent }} />,
                      title: "مسیر شغلی",
                      text: "از صفر تا بازار کار در مسیر مشخص",
                    },
                    {
                      icon: <PeopleIcon sx={{ fontSize: 50, color: COLORS.dark }} />,
                      title: "منتورینگ اختصاصی",
                      text: "پشتیبانی توسط متخصصان در طول مسیر",
                    },
                  ].map((item, idx) => (
                    <Card
                      key={idx}
                      sx={{
                        p: 3,
                        textAlign: "center",
                        borderRadius: 4,
                        width: { xs: 200, sm: 250, md: 280 },
                        transition: "all 0.3s ease",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                        ":hover": {
                          transform: "translateY(-10px)",
                          boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                        },
                      }}
                    >
                      {item.icon}
                      <Typography variant="h6" sx={{ mt: 2, mb: 1, fontWeight: "bold" }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.text}
                      </Typography>
                    </Card>
                  ))}
                </Box>
        </Box>
      </Box>

      {/* Drawer موبایل */}
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{ sx: { width: drawerWidth } }}
      >
        <Box sx={{ p: 2 }}>
          <List>
            <ListItemButton onClick={() => navigate("/")}>
              🏠
              <ListItemText primary="خانه" sx={{ ml: 1 }} />
            </ListItemButton>
            <ListItemButton onClick={() => navigate("/profile")}>
              <Person2Icon sx={{ color: "black", ml: 1 }} />
              <ListItemText primary="پروفایل" />
            </ListItemButton>
            <ListItemButton onClick={() => navigate("/courses")}>
              <FeedIcon sx={{ color: "black", ml: 1 }} />
              <ListItemText primary="دوره‌ها" />
            </ListItemButton>
            <ListItemButton onClick={() => navigate("/newsletter")}>
              <FeedIcon sx={{ color: "black", ml: 1 }} />
              <ListItemText primary="خبرنامه" />
            </ListItemButton>
            <ListItemButton onClick={() => navigate("/about")}>
              <GroupsIcon sx={{ color: "black", ml: 1 }} />
              <ListItemText primary="درباره سایت" />
            </ListItemButton>
            <ListItemButton onClick={() => navigate("/settings")}>
              <SettingsIcon sx={{ color: "black", ml: 1 }} />
              <ListItemText primary="تنظیمات" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
