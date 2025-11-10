import React, { useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Typography,
  Box,
  Snackbar,
  Alert,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "@fontsource/vazir";

export default function LoginSignupFlip() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!email) err.email = "وارد کردن ایمیل الزامی است.";
    if (!password) err.password = "پسورد الزامی است.";
    if (isSignup) {
      if (!name) err.name = "نام الزامی است.";
      if (password !== confirmPassword)
        err.confirmPassword = "پسوردها مطابقت ندارند.";
    }
    setErrors(err);

    if (Object.keys(err).length === 0) {
      navigate("/auth", { state: { email } });
    } else {
      setToast({
        show: true,
        message: "لطفا فیلدها را کامل کنید",
        type: "error",
      });
    }
  };

  const handleGoogleSuccess = (credentialResponse) => {
    console.log("Google Token:", credentialResponse.credential);
    setToast({
      show: true,
      message: "ورود با گوگل موفق بود 🎉",
      type: "success",
    });
    navigate("/auth");
  };

  const handleGoogleError = () => {
    setToast({
      show: true,
      message: "ورود با گوگل با خطا مواجه شد",
      type: "error",
    });
  };

  const containerStyles = {
    perspective: "1500px",
    width: "100%",
    maxWidth: 400,
    height: 500,
    mx: "auto",
  };

  const cardStyles = {
    width: "100%",
    height: "550px",
    position: "relative",
    transformStyle: "preserve-3d",
    transition: "transform 1.2s",
    transform: isSignup ? "rotateY(180deg)" : "rotateY(0deg)",
  };

  const sideStyles = {
    position: "absolute",
    width: "100%",
    height: "100%",
    backfaceVisibility: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "32px",
    borderRadius: "16px",
    backgroundColor: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(22px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    direction: "rtl",
    fontFamily: "Vazir, sans-serif",
  };

  const frontStyles = { ...sideStyles, transform: "rotateY(0deg)" };
  const backStyles = { ...sideStyles, transform: "rotateY(180deg)" };

  const textFieldStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      "& input": {
        textAlign: "right", // متن دقیقاً راست
        direction: "rtl",
        fontFamily: "Vazir, sans-serif",
        color: "#fff",
      },
      "& fieldset": { borderColor: "rgba(255,255,255,0.7)" },
      "&:hover fieldset": { borderColor: "#fff" },
      "&.Mui-focused fieldset": { borderColor: "#fff" },
    },
    "& .MuiInputLabel-root": {
      color: "rgba(255,255,255,0.9)",
      right: 0,
      transformOrigin: "top right",
      textAlign: "right",
      fontFamily: "Vazir, sans-serif",
    },
    "& .MuiFormHelperText-root": {
      color: "#ff7070",
      fontFamily: "Vazir, sans-serif",
      textAlign: "right",
    },
  };

  const headerStyles = {
    fontSize: "2.4rem", // بزرگ‌تر برای login/signup
    color: "#fff",
    fontWeight: "bold",
    mb: 3,
    textAlign: "center",
  };

  const btnPrimary = {
    width: "100%",
    mt: 2,
    py: 1.6,
    fontFamily: "Vazir, sans-serif",
    fontWeight: "bold",
    fontSize: "1.1rem",
  };

  const btnSwitch = {
    width: "100%",
    mt: 2,
    color: "#fff",
    fontWeight: "bold",
    fontFamily: "Vazir, sans-serif",
    textTransform: "none",
    backgroundColor: "rgba(255,255,255,0.15)",
    "&:hover": { backgroundColor: "rgba(255,255,255,0.25)" },
  };

  const pulseAnimation = {
    scale: [1, 1.04, 1],
    transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
  };

  return (
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0d47a1, #bf360c)",
          fontFamily: "Vazir, sans-serif",
          direction: "rtl",
        }}
      >
        <Box sx={containerStyles}>
          <Box sx={cardStyles}>
            {/* ---------- Login ---------- */}
            <Box sx={frontStyles}>
              <motion.div animate={pulseAnimation}>
                <Typography sx={headerStyles}>ورود به PC Learn</Typography>
              </motion.div>

              <form onSubmit={handleSubmit}>
                <TextField
                  label="ایمیل"
                  fullWidth
                  margin="normal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={textFieldStyle}
                  placeholder="ایمیل خود را وارد کنید"
                />
                <TextField
                  label="رمز عبور"
                  fullWidth
                  margin="normal"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={!!errors.password}
                  helperText={errors.password}
                  sx={textFieldStyle}
                  placeholder="رمز عبور خود را وارد کنید"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPass(!showPass)}>
                          {showPass ? (
                            <VisibilityOff sx={{ color: "#fff" }} />
                          ) : (
                            <Visibility sx={{ color: "#fff" }} />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      sx={{ color: "#fff" }}
                    />
                  }
                  label="مرا به خاطر بسپار"
                  sx={{ color: "#fff", ml: 0 }}
                />

                <Button type="submit" variant="contained" sx={btnPrimary}>
                  ورود
                </Button>

                <Box mt={2} sx={{ display: "flex", justifyContent: "center" }}>
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    size="large"
                    text="signin_with"
                  />
                </Box>

                <Button sx={btnSwitch} onClick={() => setIsSignup(true)}>
                  ثبت‌نام نکرده‌اید؟ ایجاد حساب جدید
                </Button>
              </form>
            </Box>

            {/* ---------- Signup ---------- */}
            <Box sx={backStyles}>
              <motion.div animate={pulseAnimation}>
                <Typography sx={headerStyles}>ثبت‌نام در PC Learn</Typography>
              </motion.div>

              <form onSubmit={handleSubmit}>
                <TextField
                  label="نام کامل"
                  fullWidth
                  margin="normal"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  error={!!errors.name}
                  helperText={errors.name}
                  sx={textFieldStyle}
                  placeholder="نام کامل خود را وارد کنید"
                />
                <TextField
                  label="ایمیل"
                  fullWidth
                  margin="normal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={textFieldStyle}
                  placeholder="ایمیل خود را وارد کنید"
                />
                <TextField
                  label="رمز عبور"
                  fullWidth
                  margin="normal"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={!!errors.password}
                  helperText={errors.password}
                  sx={textFieldStyle}
                  placeholder="رمز عبور خود را وارد کنید"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPass(!showPass)}>
                          {showPass ? (
                            <VisibilityOff sx={{ color: "#fff" }} />
                          ) : (
                            <Visibility sx={{ color: "#fff" }} />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="تایید رمز عبور"
                  fullWidth
                  margin="normal"
                  type={showConfirmPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  sx={textFieldStyle}
                  placeholder="رمز عبور را دوباره وارد کنید"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowConfirmPass(!showConfirmPass)}
                        >
                          {showConfirmPass ? (
                            <VisibilityOff sx={{ color: "#fff" }} />
                          ) : (
                            <Visibility sx={{ color: "#fff" }} />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button type="submit" variant="contained" sx={btnPrimary}>
                  ثبت‌نام
                </Button>

                <Box mt={2} sx={{ display: "flex", justifyContent: "center" }}>
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    size="large"
                    text="signup_with"
                  />
                </Box>

                <Button sx={btnSwitch} onClick={() => setIsSignup(false)}>
                  حساب دارید؟ وارد شوید
                </Button>
              </form>
            </Box>
          </Box>
        </Box>

        <Snackbar
          open={toast.show}
          autoHideDuration={2000}
          onClose={() => setToast({ show: false, message: "", type: "" })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity={toast.type === "success" ? "success" : "error"}
            sx={{ width: "100%", fontFamily: "Vazir, sans-serif" }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    </GoogleOAuthProvider>
  );
}
