/** @jsxImportSource @emotion/react */
import React from "react";
import { Box, Typography, Button, TextField, IconButton } from "@mui/material";
import { styled } from "@mui/system";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: "#111",
  color: "#fff",
  padding: theme.spacing(8, 4),
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: theme.spacing(4),
}));

const FooterColumn = styled(Box)(({ theme }) => ({
  flex: "1 1 200px",
  minWidth: 200,
}));

const FooterTitle = styled(Typography)({
  fontWeight: "bold",
  marginBottom: "1rem",
  fontSize: "1.1rem",
});

const FooterLink = styled(Typography)({
  marginBottom: "0.6rem",
  cursor: "pointer",
  "&:hover": {
    color: "#D27519",
  },
});

const SocialIcons = styled(Box)({
  display: "flex",
  gap: "0.5rem",
  marginTop: "0.5rem",
});

export default function Footer() {
  return (
    <FooterContainer>
      {/* About Us */}
      <FooterColumn>
        <FooterTitle>درباره ما</FooterTitle>
        <Typography variant="body2" sx={{ mb: 1 }}>
          آکادمی ما بهترین دوره‌های برنامه‌نویسی و آموزش‌های عملی را ارائه می‌دهد.
        </Typography>
        <SocialIcons>
          <IconButton color="inherit" href="#"><FacebookIcon /></IconButton>
          <IconButton color="inherit" href="#"><TwitterIcon /></IconButton>
          <IconButton color="inherit" href="#"><InstagramIcon /></IconButton>
          <IconButton color="inherit" href="#"><LinkedInIcon /></IconButton>
        </SocialIcons>
      </FooterColumn>

      {/* Quick Links */}
      <FooterColumn>
        <FooterTitle>لینک‌های سریع</FooterTitle>
        <FooterLink onClick={() => window.location.href = "/courses"}>دوره‌ها</FooterLink>
        <FooterLink onClick={() => window.location.href = "/about"}>درباره سایت</FooterLink>
        <FooterLink onClick={() => window.location.href = "/contact"}>تماس با ما</FooterLink>
        <FooterLink onClick={() => window.location.href = "/newsletter"}>خبرنامه</FooterLink>
      </FooterColumn>

      {/* Contact */}
      <FooterColumn>
        <FooterTitle>ارتباط با ما</FooterTitle>
        <Typography variant="body2" sx={{ mb: 1 }}>ایمیل: info@pclearn.com</Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</Typography>
        <Typography variant="body2">آدرس: تهران، ایران</Typography>
      </FooterColumn>

      {/* Newsletter */}
      <FooterColumn>
        <FooterTitle>خبرنامه</FooterTitle>
        <Typography variant="body2" sx={{ mb: 1 }}>
          ایمیل خود را وارد کنید تا جدیدترین دوره‌ها و اخبار را دریافت کنید:
        </Typography>
        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
          <TextField
            variant="filled"
            size="small"
            placeholder="ایمیل شما"
            sx={{
              backgroundColor: "#222",
              borderRadius: "8px",
              input: { color: "#fff" },
              width: "100%",
            }}
          />
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#D27519",
              "&:hover": { backgroundColor: "#ff8a3d" },
            }}
          >
            ثبت
          </Button>
        </Box>
      </FooterColumn>
    </FooterContainer>
  );
}
