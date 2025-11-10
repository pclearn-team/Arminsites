import React, { useState, useMemo } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  IconButton,
  Tooltip,
  CssBaseline,
} from "@mui/material";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness6Icon from "@mui/icons-material/Brightness6";
import { ThemeProvider, createTheme } from "@mui/material/styles";
const drawerWidth = 280;
const APP_BAR_HEIGHT = 64;

// ---------------- AddTaskPage ----------------
export function AddTaskPage({ tasks, setTasks, lang }) {
  const [form, setForm] = useState({ title: "", date: "", time: "", desc: "" });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.title) return;
    if (editingId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId ? { ...form, id: editingId } : task
        )
      );
      setEditingId(null);
    } else {
      setTasks([...tasks, { ...form, id: Date.now() }]);
    }
    setForm({ title: "", date: "", time: "", desc: "" });
  };

  const handleDelete = (id) => setTasks(tasks.filter((task) => task.id !== id));
  const handleEdit = (task) => {
    setForm(task);
    setEditingId(task.id);
  };

  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label={lang === "en" ? "Title" : "عنوان"}
          name="title"
          value={form.title}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          multiline
          rows={3}
          label={lang === "en" ? "Description" : "توضیحات"}
          name="desc"
          value={form.desc}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <Button variant="contained" onClick={handleSubmit}>
          {editingId
            ? lang === "en"
              ? "Save Changes"
              : "ذخیره تغییرات"
            : lang === "en"
            ? "Add"
            : "ثبت"}
        </Button>
      </Grid>

      <Grid item xs={12} md={6}>
        {tasks.map((task) => (
          <Card key={task.id} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle1">{task.title}</Typography>
              <Typography variant="body2">
                {task.date} - {task.time}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {task.desc}
              </Typography>
              <Box>
                <IconButton onClick={() => handleEdit(task)}>
                  <EditIcon color="primary" />
                </IconButton>
                <IconButton onClick={() => handleDelete(task.id)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Grid>
  );
}

// ---------------- ProjectPage ----------------
export function ProjectPage({ tasks, setTasks, lang }) {
  const handleDelete = (id) => setTasks(tasks.filter((task) => task.id !== id));

  const now = new Date();
  const expired = [];
  const inProgress = [];
  const upcoming = [];

  tasks.forEach((task) => {
    if (!task.date) return;
    const taskDate = new Date(`${task.date}T${task.time || "00:00"}`);
    const diffDays = Math.floor((taskDate - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) expired.push(task);
    else if (diffDays <= 2) inProgress.push(task);
    else upcoming.push(task);
  });

  const sortByDate = (arr) =>
    arr.sort(
      (a, b) =>
        new Date(`${a.date}T${a.time || "00:00"}`) -
        new Date(`${b.date}T${b.time || "00:00"}`)
    );

  const columns = [
    {
      title: lang === "en" ? "Done" : "انجام‌شده",
      color: "#ffebee",
      tasks: sortByDate(expired),
    },
    {
      title: lang === "en" ? "In Progress" : "در حال انجام",
      color: "#fff3e0",
      tasks: sortByDate(inProgress),
    },
    {
      title: lang === "en" ? "To Do" : "در انتظار",
      color: "#e3f2fd",
      tasks: sortByDate(upcoming),
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row-reverse",
        height: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
        width: "100%",
        gap: 2,
        p: 2,
      }}
    >
      {columns.map((col, idx) => (
        <Box
          key={idx}
          sx={{
            flex: 1,
            bgcolor: col.color,
            borderRadius: 2,
            p: 2,
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
          }}
        >
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 2, fontWeight: "bold" }}
          >
            {col.title}
          </Typography>
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            {col.tasks.length === 0 ? (
              <Typography align="center" color="text.secondary">
                {lang === "en" ? "No tasks available" : "تسکی موجود نیست"}
              </Typography>
            ) : (
              col.tasks.map((task) => (
                <Tooltip
                  key={task.id}
                  title={`${task.date} ${task.time} | ${task.desc}`}
                  arrow
                  placement="top"
                >
                  <Card sx={{ mb: 2, borderRadius: 2, boxShadow: 2 }}>
                    <CardContent
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight="bold">
                        {task.title}
                      </Typography>
                      <IconButton onClick={() => handleDelete(task.id)}>
                        <DeleteIcon color="error" />
                      </IconButton>
                    </CardContent>
                  </Card>
                </Tooltip>
              ))
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

// ---------------- Settings Page ----------------
export function Settings({ lang, setLang }) {
  return (
    <Box p={3}>
      <Typography variant="h5">
        ⚙️ {lang === "en" ? "Settings" : "تنظیمات"}
      </Typography>
      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => setLang(lang === "en" ? "fa" : "en")}
      >
        {lang === "en" ? "Change to Persian" : "تغییر به انگلیسی"}
      </Button>
    </Box>
  );
}

// ---------------- Main App ----------------
export default function Ap() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("light");
  const [lang, setLang] = useState("en"); // ✅ زبان پیش‌فرض

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        {/* ✅ Drawer */}
        <Drawer
          anchor="left"
          open={open}
          onClose={toggleDrawer(false)}
          PaperProps={{ sx: { width: drawerWidth } }}
          variant="temporary"
          sx={{ zIndex: "10000" }}
        >
          <Box sx={{ p: 2 }}>
            <List>
              <ListItemButton
                component={Link}
                to="/add-task"
                onClick={toggleDrawer(false)}
              >
                <ListItemText
                  primary={lang === "en" ? "Add Task" : "افزودن کار"}
                  sx={{ color: "black" }}
                />
              </ListItemButton>
              <ListItemButton
                component={Link}
                to="/projects"
                onClick={toggleDrawer(false)}
              >
                <ListItemText
                  primary={lang === "en" ? "Projects" : "پروژه‌ها"}
                />
              </ListItemButton>
              <ListItemButton
                component={Link}
                to="/settings"
                onClick={toggleDrawer(false)}
              >
                <ListItemText
                  primary={lang === "en" ? "Settings" : "تنظیمات"}
                />
              </ListItemButton>
            </List>
          </Box>
        </Drawer>

        {/* ✅ AppBar */}
        <AppBar
          position="fixed"
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
        >
          <Toolbar>
            <IconButton
              onClick={toggleDrawer(true)}
              color="inherit"
              edge="start"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>

            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{ flexGrow: 1 }}
            >
              {lang === "en" ? "Task Manager" : "مدیریت کارها"}
            </Typography>

            {/* ✅ دکمه دارک/لایت */}
            <IconButton
              color="inherit"
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              <Brightness6Icon />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* ✅ محتوای صفحات */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            mt: `${APP_BAR_HEIGHT}px`,
          }}
        >
          <Routes>
            <Route
              path="/add-task"
              element={<AddTaskPage tasks={tasks} setTasks={setTasks} lang={lang} />}
            />
            <Route
              path="/projects"
              element={<ProjectPage tasks={tasks} setTasks={setTasks} lang={lang} />}
            />
            <Route
              path="/settings"
              element={<Settings lang={lang} setLang={setLang} />}
            />
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}
