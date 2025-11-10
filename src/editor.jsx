import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-javascript";
import { LiveProvider, LivePreview, LiveError } from "react-live";
import { ArrowBack, Code as CodeIcon, Visibility } from "@mui/icons-material";
import { Button } from "@mui/material";

export default function ExerciseEditor() {
  const navigate = useNavigate();
  const [code, setCode] = useState(`function App() {
  return <h2>Hello World!</h2>;
}`);

  return (
    <div
      style={{
        background: "#0d1117",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* دکمه بازگشت */}
      <Button
        variant="contained"
        startIcon={<ArrowBack />}
        onClick={() => navigate(-1)}
        style={{ marginBottom: "20px" }}
      >
        بازگشت
      </Button>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <CodeIcon style={{ fontSize: 28, color: "#4fc3f7" }} />
        <h1 style={{ margin: 0 }}>تمرین JavaScript / React</h1>
      </div>
      <p style={{ marginBottom: "20px" }}>
        کد خودت رو بنویس و نتیجه را در ستون کناری ببین
      </p>

      <LiveProvider code={code} noInline={false}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "20px",
            flexGrow: 1,
            minHeight: "70vh",
          }}
        >
          {/* ستون ادیتور */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <CodeIcon style={{ color: "#4fc3f7" }} />
              <h3 style={{ margin: 0 }}>ادیتور</h3>
            </div>
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={(code) =>
                Prism.highlight(code, Prism.languages.jsx, "jsx")
              }
              padding={15}
              style={{
                background: "#1e1e2f",
                fontFamily: "monospace",
                fontSize: 16,
                borderRadius: "12px",
                minHeight: "100%",
              }}
            />
          </div>

          {/* ستون خروجی */}
          <div
            style={{
              flex: 1,
              background: "#121826",
              borderRadius: "12px",
              padding: "15px",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <Visibility style={{ color: "#4fc3f7" }} />
              <h3 style={{ margin: 0 }}>خروجی</h3>
            </div>
            <LiveError style={{ color: "red", fontFamily: "monospace" }} />
            <LivePreview />
          </div>
        </div>
      </LiveProvider>
    </div>
  );
}
