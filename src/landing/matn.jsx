import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Typography } from "@mui/material";

const Container = styled(motion.section)`
  min-height: 100vh;
  padding: 5rem 2rem;
  background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
  color: #f5f5f5;
  font-family: "Vazir", sans-serif;
  direction: rtl;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 3rem;
  text-align: center;
  background: linear-gradient(90deg, #7b1fa2, #e91e63, #ffeb3b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Section = styled(motion.article)`
  margin-bottom: 4rem;
  line-height: 1.9;
`;

const Heading = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffd54f;
  margin-bottom: 1rem;
`;

const Paragraph = styled.p`
  color: #ddd;
  margin-bottom: 1rem;
  font-size: 1.05rem;
  text-align: justify;
`;

const CodeBlock = styled.pre`
  background: rgba(0, 0, 0, 0.6);
  color: #4ef037;
  border-radius: 15px;
  padding: 1rem;
  font-family: "Fira Code", monospace;
  text-align: left;
  direction: ltr;
  white-space: pre-wrap;
  margin-top: 1rem;
  font-size: 0.9rem;
  box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
`;

export default function JsTutorialText() {
  const sections = [
    {
      title: "مرحله ۱: آشنایی با JavaScript",
      paragraphs: [
        "جاوااسکریپت زبانی است که به صفحات وب زندگی می‌بخشد و به توسعه‌دهندگان اجازه می‌دهد تا رفتار پویا و تعاملی را به صفحات اضافه کنند.",
        "می‌توان از آن برای تغییر محتوای صفحه، کنترل رویدادها، ساخت انیمیشن‌ها، و ارتباط با سرور استفاده کرد.",
        "جاوااسکریپت در مرورگر اجرا می‌شود، اما امروزه با ابزارهایی مثل Node.js در سمت سرور هم قابل استفاده است.",
      ],
      code: `console.log("Hello, JavaScript!");`,
    },
    {
      title: "مرحله ۲: متغیرها در JavaScript",
      paragraphs: [
        "متغیرها برای ذخیره‌ی اطلاعات استفاده می‌شوند. در جاوااسکریپت سه روش برای تعریف متغیر وجود دارد: var، let و const.",
        "var روش قدیمی‌تر است و امروزه کمتر استفاده می‌شود، در حالی که let و const رفتار مدرن‌تری دارند.",
        "از let برای متغیرهایی که مقدارشان ممکن است تغییر کند، و از const برای مقادیر ثابت استفاده می‌شود.",
      ],
      code: `let city = "Tehran";\nconst country = "Iran";\nconsole.log(city, country);`,
    },
    {
      title: "مرحله ۳: توابع در JavaScript",
      paragraphs: [
        "توابع بخش‌های قابل استفاده‌ی مجدد از کد هستند که برای انجام کار خاصی تعریف می‌شوند.",
        "تابع می‌تواند ورودی (پارامتر) بگیرد و خروجی (return value) تولید کند.",
        "این باعث می‌شود که برنامه‌نویسی ساختارمندتر، قابل نگهداری‌تر و خواناتر شود.",
      ],
      code: `function greet(name) {\n  return "سلام " + name + "!";\n}\nconsole.log(greet("دنیا"));`,
    },
    {
      title: "مرحله ۴: شرط‌ها و تصمیم‌گیری",
      paragraphs: [
        "در برنامه‌نویسی، شرط‌ها برای اجرای بخش خاصی از کد، در صورت درست بودن یک عبارت منطقی استفاده می‌شوند.",
        "در جاوااسکریپت از دستور if و else برای تصمیم‌گیری استفاده می‌کنیم.",
      ],
      code: `let age = 20;\nif (age >= 18) {\n  console.log("شما بزرگسال هستید.");\n} else {\n  console.log("شما هنوز به سن قانونی نرسیده‌اید.");\n}`,
    },
  ];

  return (
    <Container
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Title>📘 آموزش گام‌به‌گام JavaScript</Title>

      {sections.map((section, i) => (
        <Section
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2, duration: 0.6 }}
        >
          <Heading>{section.title}</Heading>
          {section.paragraphs.map((p, j) => (
            <Paragraph key={j}>{p}</Paragraph>
          ))}
          <CodeBlock>{section.code}</CodeBlock>
        </Section>
      ))}

      <Typography
        variant="h6"
        align="center"
        sx={{ color: "#4ef037", fontWeight: "bold", marginTop: "3rem" }}
      >
        🎉 تبریک! آموزش مقدماتی جاوااسکریپت تموم شد!
      </Typography>
    </Container>
  );
}
