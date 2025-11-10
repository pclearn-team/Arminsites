import React, { useState } from "react";
import styled, { ThemeProvider, createGlobalStyle, keyframes } from "styled-components";
import { FaFilter } from "react-icons/fa";
import ArticleIcon from "@mui/icons-material/Article";
import NewspaperIcon from "@mui/icons-material/Newspaper";

const theme = {
  colors: {
    primary: "#04ABA2",
    secondary: "#4CAF50",
    accent: "#9B9FE4",
    background: "#23316cff",
    text: "#0b1220",
  },
};

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: 'Poppins', sans-serif;
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
  }
`;

const BackgroundWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
  background-color: #0c2141ff;
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 40px 20px;
  position: relative;
`;

const Header = styled.header`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: flex-start;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  color: ${(props) => props.theme.colors.primary};
  text-shadow: 1px 1px 4px rgba(0,0,0,0.1);
`;

const SearchFilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  flex-wrap: wrap;
`;

const SearchBar = styled.input`
  padding: 12px 16px;
  border: 2px solid ${(props) => props.theme.colors.accent};
  border-radius: 12px;
  flex: 1;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s;
  &:focus {
    border-color: ${(props) => props.theme.colors.secondary};
    box-shadow: 0 0 12px rgba(0,0,0,0.1);
  }
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 2px solid ${(props) => props.theme.colors.accent};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: rgba(4, 171, 162, 0.1);
  }
`;

const FilterSelect = styled.select`
  padding: 6px 10px;
  border: none;
  outline: none;
  font-size: 1rem;
  background: transparent;
  cursor: pointer;
`;

const Switcher = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 15px;
`;

const SwitchButton = styled.button`
  padding: 10px 22px;
  border-radius: 14px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  background: ${(props) => (props.active ? props.theme.colors.primary : "#e0e0e0")};
  color: ${(props) => (props.active ? "#fff" : "#333")};
  transition: all 0.3s;
  &:hover {
    background: ${(props) => (props.active ? props.theme.colors.secondary : "#d5d5d5")};
  }
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  width: 100%;
  max-width: 1200px;
  margin-top: 35px;
`;

const BlogCard = styled.div`
  position: relative;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 8px 25px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.05);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  &:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 18px 48px rgba(0,0,0,0.25), 0 6px 12px rgba(0,0,0,0.08);
    background: rgba(255, 255, 255, 0.25);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  transition: transform 0.4s ease, filter 0.4s ease;
  ${BlogCard}:hover & {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) contrast(1.05);
  }
`;

const CardContent = styled.div`
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.primary};
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
  transition: color 0.3s;
  ${BlogCard}:hover & {
    color: ${(props) => props.theme.colors.secondary};
  }
`;

const CardText = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: #555;
`;

const ReadMore = styled.button`
  align-self: flex-start;
  padding: 12px 22px;
  font-weight: bold;
  font-size: 1rem;
  color: #fff;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.accent});
  box-shadow: 0 6px 15px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    background: linear-gradient(135deg, ${(props) => props.theme.colors.secondary}, ${(props) => props.theme.colors.primary});
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 10px 22px rgba(0,0,0,0.15);
  }
`;

const Tag = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  background-color: ${(props) => props.theme.colors.secondary};
  color: #fff;
  font-size: 0.85rem;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 12px;
  text-transform: uppercase;
`;

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalContent = styled.div`
  background: #fff;
  border-radius: 18px;
  max-width: 700px;
  width: 90%;
  padding: 35px;
  box-shadow: 0 12px 38px rgba(0,0,0,0.25);
`;

const CloseButton = styled.button`
  background: ${(props) => props.theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 20px;
  &:hover {
    background: ${(props) => props.theme.colors.secondary};
  }
`;

const FABContainer = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const MainFAB = styled.button`
  width: 65px;
  height: 65px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.primary};
  color: #fff;
  border: none;
  font-size: 30px;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0,0,0,0.25);
  transition: all 0.3s;
  &:hover {
    background: ${(props) => props.theme.colors.secondary};
    transform: translateY(-5px);
  }
`;

const SubFAB = styled.button`
  position: absolute;
  width: ${(props) => (props.active ? `${props.size}px` : '0px')};
  height: ${(props) => (props.active ? `${props.size}px` : '0px')};
  border-radius: 50%;
  background: ${(props) => props.theme.colors.accent};
  color: #fff;
  border: none;
  font-size: 20px;
  cursor: pointer;
  transform: ${(props) => props.active ? `translate(${props.x}px, ${props.y}px)` : 'translate(0,0)'};
  transition: all 0.35s ease;
  opacity: ${(props) => (props.active ? 1 : 0)};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FullScreenFormWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(245,246,250,0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1002;
`;

const FullScreenForm = styled.div`
  width: 600px;
  max-width: 95%;
  height: 85%;
  background: #fff;
  border-radius: 18px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${fadeIn} 0.4s ease forwards;
  overflow-y: auto;
  box-shadow: 0 12px 35px rgba(0,0,0,0.25);
`;

const AddInput = styled.input`
  padding:14px 16px;
  border:1px solid #ccc;
  border-radius:12px;
  outline:none;
  font-size:1rem;
  &:focus {
    border-color: ${(props)=>props.theme.colors.primary};
    box-shadow:0 0 12px rgba(0,0,0,0.15);
  }
`;

const AddButton = styled.button`
  padding:14px;
  background: ${(props)=>props.theme.colors.primary};
  color:#fff;
  border:none;
  border-radius:12px;
  font-weight:bold;
  cursor:pointer;
  font-size:1rem;
  &:hover {
    background: ${(props)=>props.theme.colors.secondary};
  }
`;

const FormSwitcher = styled.div`
  display: flex;
  gap: 12px;
`;

const FormSwitchButton = styled.button`
  padding: 10px 22px;
  border-radius: 14px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  background: ${(props) => (props.active ? props.theme.colors.primary : "#e0e0e0")};
  color: ${(props) => (props.active ? "#fff" : "#333")};
  transition: all 0.3s;
  &:hover {
    background: ${(props) => (props.active ? props.theme.colors.secondary : "#d5d5d5")};
  }
`;

const initialArticles = [
  { id: 1, title: "راهنمای React برای مبتدی‌ها", text: "این مقاله به شما کمک می‌کند تا اصول React را یاد بگیرید و اولین کامپوننت خود را بسازید.", category: "برنامه‌نویسی", img: "https://source.unsplash.com/600x400/?coding,react" },
  { id: 2, title: "بهبود سرعت وبسایت", text: "در این مقاله نکاتی برای افزایش سرعت و بهینه‌سازی وبسایت شما آورده شده است.", category: "سئو", img: "https://source.unsplash.com/600x400/?website,speed" },
  { id: 3, title: "آشنایی با Styled-Components", text: "چگونه می‌توان با Styled-Components استایل‌های زیبا و مدرن در React ایجاد کرد.", category: "فرانت‌اند", img: "https://source.unsplash.com/600x400/?design,ui" }
];

const initialNews = [
  { id: 1, title: "نسخه جدید React منتشر شد", text: "React 20 با قابلیت‌های جدید و بهبود عملکرد منتشر شد.", category: "تکنولوژی", img: "https://source.unsplash.com/600x400/?react,news" },
  { id: 2, title: "کنفرانس بین‌المللی برنامه‌نویسی", text: "این کنفرانس فرصتی عالی برای یادگیری و شبکه‌سازی در حوزه برنامه‌نویسی است.", category: "رویداد", img: "https://source.unsplash.com/600x400/?conference,tech" }
];

export default function BlogApp() {
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [type, setType] = useState("articles");
  const [category, setCategory] = useState("all");
  const [fabOpen, setFabOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [formType, setFormType] = useState("article");
  const [articles, setArticles] = useState(initialArticles);
  const [news, setNews] = useState(initialNews);
  const [formData, setFormData] = useState({ title: "", text: "", catOrImg: "", image: "" });

  const posts = type === "articles" ? articles : news;
  const filteredPosts = posts.filter(
    (p) => (category === "all" || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase())
  );
  const categories = ["all", ...new Set(posts.map((p) => p.category))];

  const toggleFAB = () => setFabOpen(!fabOpen);
  const openAddForm = (t) => { setFormType(t); setAddOpen(true); setFormData({ title: "", text: "", catOrImg: "", image: "" }); };
  const handleAdd = () => {
    if (!formData.title || !formData.text) return;
    const newItem = { id: Date.now(), title: formData.title, text: formData.text, category: formData.catOrImg || "عمومی", img: formData.image || (formType==="news"?formData.catOrImg:"") };
    if (formType === "article") setArticles((prev) => [...prev, newItem]);
    else setNews((prev) => [...prev, newItem]);
    setAddOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <BackgroundWrapper>
        <svg viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path className="wave1" d="M0 400C300 300 600 500 1200 400V800H0V400Z" />
          <path className="wave2" d="M0 500C250 450 500 550 1200 450V800H0V500Z" />
          <path className="wave3" d="M0 600C200 550 400 650 1200 550V800H0V600Z" />
          <path className="wave4" d="M0 700C150 650 300 750 1200 650V800H0V700Z" />
          <path className="wave5" d="M0 750C100 700 200 800 1200 700V800H0V750Z" />
        </svg>
      </BackgroundWrapper>

      <Page>
        <Header>
          <Title>وبلاگ من</Title>
          <SearchFilterContainer>
            <SearchBar placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <FilterContainer>
              <FaFilter color={theme.colors.primary} />
              <FilterSelect value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </FilterSelect>
            </FilterContainer>
          </SearchFilterContainer>
        </Header>

        <Switcher>
          <SwitchButton active={type==="articles"} onClick={() => setType("articles")}>مقالات</SwitchButton>
          <SwitchButton active={type==="news"} onClick={() => setType("news")}>اخبار</SwitchButton>
        </Switcher>

        <BlogGrid>
          {filteredPosts.map((p) => (
            <BlogCard key={p.id} onClick={() => setSelectedPost(p)}>
              <CardImage src={p.img} alt={p.title} />
              <Tag>{p.category}</Tag>
              <CardContent>
                <CardTitle>{p.title}</CardTitle>
                <CardText>{p.text}</CardText>
                <ReadMore>ادامه مطلب</ReadMore>
              </CardContent>
            </BlogCard>
          ))}
        </BlogGrid>

        {selectedPost && (
          <ModalBackdrop onClick={() => setSelectedPost(null)}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.text}</p>
              <CloseButton onClick={() => setSelectedPost(null)}>بستن</CloseButton>
            </ModalContent>
          </ModalBackdrop>
        )}

        <FABContainer>
          <MainFAB onClick={toggleFAB}>+</MainFAB>
          <SubFAB active={fabOpen} size={55} x={-80} y={-10} onClick={() => openAddForm("article")}>
            <ArticleIcon fontSize="medium" />
          </SubFAB>
          <SubFAB active={fabOpen} size={55} x={-60} y={-80} onClick={() => openAddForm("news")}>
            <NewspaperIcon fontSize="medium" />
          </SubFAB>
        </FABContainer>

        {addOpen && (
          <FullScreenFormWrapper>
            <FullScreenForm>
              <h2>افزودن {formType === "article" ? "مقاله" : "خبر"} جدید</h2>
              <FormSwitcher>
                <FormSwitchButton active={formType === "article"} onClick={() => setFormType("article")}>مقاله</FormSwitchButton>
                <FormSwitchButton active={formType === "news"} onClick={() => setFormType("news")}>خبر</FormSwitchButton>
              </FormSwitcher>
              <AddInput placeholder="عنوان" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              <AddInput placeholder="متن" value={formData.text} onChange={(e) => setFormData({ ...formData, text: e.target.value })} />
              <AddInput placeholder={formType === "article" ? "دسته‌بندی" : "آدرس تصویر"} value={formData.catOrImg} onChange={(e) => setFormData({ ...formData, catOrImg: e.target.value })} />
              {formType === "article" && <AddInput placeholder="آدرس تصویر (اختیاری)" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />}
              <AddButton onClick={handleAdd}>افزودن</AddButton>
              <CloseButton onClick={() => setAddOpen(false)}>بستن</CloseButton>
            </FullScreenForm>
          </FullScreenFormWrapper>
        )}
      </Page>
    </ThemeProvider>
  );
}
