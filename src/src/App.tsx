/**
 * 应用入口文件
 * 配置路由和全局状态
 */

import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { TemplateLibrary } from './pages/TemplateLibrary';
import { AssetLibrary } from './pages/AssetLibrary';
import { Editor } from './pages/Editor';
import { Team } from './pages/Team';
import './global.css';

// 配置Tailwind主题
(window as any).tailwind = {
  config: {
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: 'hsl(221 83% 53%)',
            foreground: 'hsl(0 0% 100%)',
            hover: 'hsl(221 83% 47%)',
          },
          secondary: {
            DEFAULT: 'hsl(210 40% 96%)',
            foreground: 'hsl(222 47% 11%)',
          },
          background: 'hsl(0 0% 100%)',
          foreground: 'hsl(222 47% 11%)',
          card: 'hsl(0 0% 100%)',
          'card-foreground': 'hsl(222 47% 11%)',
          border: 'hsl(214 32% 91%)',
          input: 'hsl(214 32% 91%)',
          ring: 'hsl(221 83% 53%)',
          destructive: {
            DEFAULT: 'hsl(0 84% 60%)',
            foreground: 'hsl(0 0% 100%)',
          },
          success: {
            DEFAULT: 'hsl(142 76% 36%)',
            foreground: 'hsl(0 0% 100%)',
          },
          warning: {
            DEFAULT: 'hsl(38 92% 50%)',
            foreground: 'hsl(0 0% 100%)',
          },
          muted: {
            DEFAULT: 'hsl(215 16% 47%)',
            foreground: 'hsl(215 16% 47%)',
          },
        },
        borderRadius: {
          sm: '0.375rem',
          DEFAULT: '0.5rem',
          md: '0.5rem',
          lg: '0.75rem',
          xl: '1rem',
        },
        animation: {
          'fade-in': 'fadeIn 0.2s ease-out',
          'slide-in': 'slideIn 0.3s ease-out',
          'zoom-in': 'zoomIn 0.2s ease-out',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          slideIn: {
            '0%': { transform: 'translateY(10px)', opacity: '0' },
            '100%': { transform: 'translateY(0)', opacity: '1' },
          },
          zoomIn: {
            '0%': { transform: 'scale(0.95)', opacity: '0' },
            '100%': { transform: 'scale(1)', opacity: '1' },
          },
        },
      },
    },
  },
};

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<TemplateLibrary />} />
        <Route path="/assets" element={<AssetLibrary />} />
        <Route path="/editor/:projectId?" element={<Editor />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </HashRouter>
  );
}
