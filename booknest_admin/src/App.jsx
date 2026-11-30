// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).

import { Route, Routes } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<h1><a href="/products">aksjdflkasj</a></h1>}/>
      <Route path="/products" element={<ProductPage/>} />
    </Routes>
  );
}
