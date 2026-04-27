import express from "express";

const app = express();
const port = process.env.PORT || 3001;
// 解析 JSON 请求体（POST /api/users 会用到）
app.use(express.json());
let hit = 0;

// ----- 根路径 -----
app.get("/", (req, res) => {
  hit++;
 res.send(`Hello World:${hit}`);
});

// ----- 简单 GET -----
app.get("/api/hello", (req, res) => {
  res.json({ hello: "world" });
});

// ----- 路径参数 :id -----
app.get("/api/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({ userId: id, name: `用户 ${id}` });
});

// ----- 查询字符串 ?q= & page= -----
app.get("/api/search", (req, res) => {
  const { q, page = "1" } = req.query;
  res.json({ keyword: q, page: Number(page) });
});

// ----- POST 接收 JSON -----
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  if (!name) {
    return res.status(400).json({ error: "缺少 name" });
  }
  res.status(201).json({ id: Date.now(), name, email });
});

// ----- 404 -----
app.use((req, res) => {
  res.status(404).json({ error: "未找到该路由" });
});

app.listen(port, () => {
  console.log(`服务已启动: http://localhost:${port}`);
});
