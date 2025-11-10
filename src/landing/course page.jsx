import React, { useState, useMemo } from "react";
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Rating,
  Stack,
  TextField,
  InputAdornment,
  Typography,
} from "@mui/material";
import {
  Search as SearchIcon,
  AccessTime as AccessTimeIcon,
  MonetizationOn as MonetizationOnIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./1.css";

const sampleCourses = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `آموزش پروژه محور React — جلسه ${i + 1}`,
  author: ["Ali Reza", "Sara", "Navid", "Hessam"][i % 4],
  duration: `${2 + (i % 5)}h ${15 + (i % 45)}m`,
  price: i % 3 === 0 ? 0 : 19 + (i % 7) * 5,
  rating: 3 + (i % 3) + (i % 2) * 0.5,
  students: 120 + i * 7,
  difficulty: ["مبتدی", "متوسط", "پیشرفته"][i % 3],
  category: ["Frontend", "Backend", "Fullstack", "UI/UX"][i % 4],
  image:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=60",
  short: "یک دورهٔ پروژه‌محور برای یادگیری عملی و سریع مفاهیم React.",
}));

function CourseCard({ course }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          borderRadius: 3,
          /* 🎨 کارت شیشه‌ای */
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "#fff",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          transition: "all 0.4s ease",
          "&:hover": {
            transform: "translateY(-10px) scale(1.02)",
            boxShadow: "0 16px 48px rgba(0, 0, 0, 0.4)",
            background: "rgba(255, 255, 255, 0.15)",
          },
        }}
      >
        <CardMedia
          component="img"
          height="180"
          image={course.image}
          alt={course.title}
          sx={{
            borderBottom: "1px solid rgba(255,255,255,0.15)",
            opacity: 0.95,
          }}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" gutterBottom color="#4fc3f7">
            {course.title}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            {course.short}
          </Typography>
          <Stack direction="row" spacing={1} mt={1} alignItems="center">
            <AccessTimeIcon fontSize="small" />
            <Typography variant="caption">{course.duration}</Typography>
          </Stack>
          <Stack direction="row" spacing={1} mt={1} alignItems="center">
            <Rating value={course.rating} precision={0.5} readOnly />
            <Typography variant="caption">
              ({course.students} دانشجو)
            </Typography>
          </Stack>
        </CardContent>
        <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
          <Box sx={{ flexGrow: 1 }}>
            {course.price === 0 ? (
              <Chip label="رایگان" color="success" />
            ) : (
              <Typography variant="h6" sx={{ color: "#55ffc3" }}>
                <MonetizationOnIcon fontSize="small" />
                ${course.price}
              </Typography>
            )}
          </Box>
          <Button
            variant="contained"
            size="small"
            sx={{
              background: "linear-gradient(90deg, #5563FF, #55FFC3)",
              "&:hover": {
                background: "linear-gradient(90deg, #262aff, #ff8f33)",
              },
            }}
            onClick={() => navigate("/journey")}
          >
            ثبت‌نام
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
}

export default function CoursePage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const filteredCourses = useMemo(() => {
    return sampleCourses.filter(
      (c) =>
        c.title.includes(search) &&
        (difficulty ? c.difficulty === difficulty : true) &&
        (category ? c.category === category : true)
    );
  }, [search, difficulty, category]);

  const paginated = useMemo(() => {
    const start = (page - 1) * 6;
    return filteredCourses.slice(start, start + 6);
  }, [filteredCourses, page]);

  return (
    <Box
      sx={{
        backgroundColor: "#0A192F", // 🎨 آبی تیره و جذاب
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <Container sx={{ py: 6 }}>
        <Stack spacing={2} direction="row" mb={4} justifyContent="center">
          <TextField
            variant="outlined"
            placeholder="جستجوی دوره..."
            size="small"
            sx={{
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 2,
              input: { color: "#fff" },
              width: "250px",
            }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#4fc3f7" }} />
                </InputAdornment>
              ),
            }}
          />
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: "#4fc3f7" }}>سطح</InputLabel>
            <Select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              sx={{ color: "#fff", background: "rgba(255,255,255,0.1)" }}
            >
              <MenuItem value="">همه</MenuItem>
              <MenuItem value="مبتدی">مبتدی</MenuItem>
              <MenuItem value="متوسط">متوسط</MenuItem>
              <MenuItem value="پیشرفته">پیشرفته</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: "#4fc3f7" }}>دسته‌بندی</InputLabel>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              sx={{ color: "#fff", background: "rgba(255,255,255,0.1)" }}
            >
              <MenuItem value="">همه</MenuItem>
              <MenuItem value="Frontend">Frontend</MenuItem>
              <MenuItem value="Backend">Backend</MenuItem>
              <MenuItem value="Fullstack">Fullstack</MenuItem>
              <MenuItem value="UI/UX">UI/UX</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Grid container spacing={4}>
          {paginated.map((course) => (
            <Grid item key={course.id} xs={12} sm={6} md={4}>
              <CourseCard course={course} />
            </Grid>
          ))}
        </Grid>

        <Stack alignItems="center" mt={6}>
          <Pagination
            count={Math.ceil(filteredCourses.length / 6)}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
          />
        </Stack>
      </Container>
    </Box>
  );
}
