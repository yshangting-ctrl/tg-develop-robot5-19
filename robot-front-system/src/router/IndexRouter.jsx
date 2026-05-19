import React from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Login from '../views/login/Login'
import NewsSandBox from '../views/sandbox/NewsSandBox'

export default function IndexRouter() {
  return (
    // 这里只有 1 个 HashRouter ✅ 正确
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<NewsSandBox />} />
      </Routes>
    </HashRouter>
  )
}