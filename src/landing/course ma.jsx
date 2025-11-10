import React, { useRef, useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate } from "react-router-dom";
import {
  Html,
  Web,
  Javascript,
  Terminal,
  Storage,
  Build,
  Cloud as CloudIcon,
  Public,
  Security,
  School,
  Laptop,
  Book,
  Code,
  GitHub,
  BugReport,
} from "@mui/icons-material";

const float = keyframes`
  0% { transform: translateY(0px) rotate(0deg);}
  50% { transform: translateY(-15px) rotate(5deg);}
  100% { transform: translateY(0px) rotate(0deg);}
`;

const Container = styled.div`
  width: 100%;
  height: 450vh;
  background: linear-gradient(180deg, #0d1117, #1b1f28);
  position: relative;
  overflow: hidden;
`;

const SVGPath = styled.svg`
  width: 300px;
  height: 450vh;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 0;
`;

const Card = styled.div`
  position: absolute;
  width: 160px;
  padding: 12px;
  border-radius: 18px;
  background: #121826;
  color: #ffffff;
  text-align: center;
  box-shadow: 0px 5px 15px rgba(79, 195, 247, 0.5);
  transform: translate(-50%, -50%);
  transition: 0.25s;
  cursor: pointer;

  svg {
    font-size: 44px;
    color: #4fc3f7;
  }

  &:hover {
    transform: translate(-50%, -50%) scale(1.1);
  }
`;

const CloudBG = styled.div`
  position: absolute;
  width: ${(p) => p.size}px;
  height: ${(p) => p.size * 0.6}px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  animation: ${float} ${(p) => p.duration || 6}s ease-in-out infinite;
`;

const FloatingIcon = styled.div`
  position: absolute;
  color: ${(p) => p.color || "#4fc3f7"};
  top: ${(p) => p.top};
  left: ${(p) => p.left};
  font-size: ${(p) => p.size}px;
  opacity: 0.8;
  animation: ${float} ${(p) => p.duration || 5}s ease-in-out infinite;
`;

const learningPath = [
  { icon: <Html />, title: "HTML" },
  { icon: <Web />, title: "CSS" },
  { icon: <Javascript />, title: "JavaScript" },
  { icon: <School />, title: "React" },
  { icon: <Terminal />, title: "Node.js" },
  { icon: <Storage />, title: "Database" },
  { icon: <Security />, title: "Auth" },
  { icon: <Build />, title: "APIs" },
  { icon: <CloudIcon />, title: "DevOps" },
  { icon: <Public />, title: "Deploy" },
  { icon: <Code />, title: "Exercise 1" },
  { icon: <Code />, title: "Exercise 2" },
  { icon: <Code />, title: "Exercise 3" },
];

const floatingItems = [
  { icon: <Code />, size: 40, top: "10%", left: "20%", color: "#f44336", duration: 6 },
  { icon: <GitHub />, size: 50, top: "25%", left: "70%", color: "#ffffff", duration: 7 },
  { icon: <BugReport />, size: 45, top: "40%", left: "15%", color: "#ff9800", duration: 5 },
  { icon: <Html />, size: 50, top: "55%", left: "65%", color: "#e44d26", duration: 6 },
  { icon: <Javascript />, size: 60, top: "70%", left: "30%", color: "#f0db4f", duration: 7 },
  { icon: <Web />, size: 55, top: "80%", left: "50%", color: "#264de4", duration: 5 },
  { icon: <Terminal />, size: 50, top: "90%", left: "75%", color: "#4caf50", duration: 6 },
  { icon: <Book />, size: 45, top: "15%", left: "85%", color: "#ff5722", duration: 7 },
  { icon: <Laptop />, size: 60, top: "35%", left: "5%", color: "#2196f3", duration: 6 },
  { icon: <Storage />, size: 50, top: "60%", left: "80%", color: "#795548", duration: 5 },
];

export default function ProgrammingJourneyDark() {
  const pathRef = useRef(null);
  const containerRef = useRef(null);
  const [cardPositions, setCardPositions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const totalLength = path.getTotalLength();

    const newPositions = learningPath.map((_, index) => {
      const point = path.getPointAtLength(
        ((index + 1) * totalLength) / (learningPath.length + 1)
      );
      const containerLeft = container.getBoundingClientRect().left;
      const svgLeft = path.getBoundingClientRect().left;
      const adjustedX = point.x + svgLeft - containerLeft;
      return { x: adjustedX, y: point.y };
    });

    setCardPositions(newPositions);
  }, []);

  return (
    <Container ref={containerRef}>
      <SVGPath>
        <path
          ref={pathRef}
          d="M 50 120
             C 250 230, 50 550, 250 700
             S 50 1000, 250 1200
             S 50 1500, 250 1700
             S 50 1900, 250 2100
             S 50 2300, 250 2500
             S 50 2700, 250 2900
             S 50 3100, 250 3300
             S 50 3500, 250 3700"
          stroke="#4fc3f7"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
      </SVGPath>

      <CloudBG size={120} style={{ left: "5%", top: "10%" }} duration={6} />
      <CloudBG size={150} style={{ left: "75%", top: "35%" }} duration={7} />
      <CloudBG size={100} style={{ left: "20%", top: "60%" }} duration={5} />
      <CloudBG size={140} style={{ left: "70%", top: "85%" }} duration={8} />

      {floatingItems.map((item, i) => (
        <FloatingIcon
          key={i}
          top={item.top}
          left={item.left}
          size={item.size}
          color={item.color}
          duration={item.duration}
        >
          {item.icon}
        </FloatingIcon>
      ))}

      {cardPositions.map((pos, i) => (
        <Card
          key={i}
          style={{ left: pos.x, top: pos.y }}
          onClick={() => {
            if (learningPath[i].title.startsWith("Exercise")) {
              navigate(`/exercise/${i}`);
            } else if (learningPath[i].title === "JavaScript") {
              navigate("/js-tutorial");
            } else {
              navigate(`/course/${learningPath[i].title.toLowerCase()}`);
            }
          }}
        >
          {learningPath[i].icon}
          <h4>{learningPath[i].title}</h4>
        </Card>
      ))}
    </Container>
  );
}
