/**
 * 首页（项目列表）
 * 展示用户的所有项目，支持搜索、筛选、排序
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Avatar, AvatarGroup } from '../components/Avatar';
import { ProjectCardSkeleton } from '../components/Skeleton';
import { Modal } from '../components/Modal';
import type { Project, ProjectFilterState } from '../types';

// 模拟项目数据
const mockProjects: Project[] = [
  {
    id: '1',
    name: '春季新品服饰展示',
    coverUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
    aspectRatio: '9:16',
    lastEditTime: '2024-01-15T14:30:00Z',
    createdAt: '2024-01-10T10:00:00Z',
    isCollaborative: true,
    collaborators: [
      { id: 'u1', nickname: '张三', avatar: '', role: 'editor', isOnline: true, lastSeenAt: '' },
      { id: 'u2', nickname: '李四', avatar: '', role: 'editor', isOnline: false, lastSeenAt: '' },
    ],
    status: 'active',
    version: 5,
  },
  {
    id: '2',
    name: '美妆产品种草视频',
    coverUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    aspectRatio: '1:1',
    lastEditTime: '2024-01-14T09:20:00Z',
    createdAt: '2024-01-08T16:45:00Z',
    isCollaborative: false,
    collaborators: [],
    status: 'active',
    version: 3,
  },
  {
    id: '3',
    name: '零食促销视频',
    coverUrl: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400&h=600&fit=crop',
    aspectRatio: '9:16',
    lastEditTime: '2024-01-13T18:00:00Z',
    createdAt: '2024-01-05T11:30:00Z',
    isCollaborative: true,
    collaborators: [
      { id: 'u3', nickname: '王五', avatar: '', role: 'editor', isOnline: true, lastSeenAt: '' },
    ],
    status: 'archived',
    version: 8,
  },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<ProjectFilterState>({
    search: '',
    tab: 'all',
    sortBy: 'lastEdit',
  });
  const [deleteProjectId, setDeleteProjectId] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // 模拟加载项目
  useEffect(() => {
    const timer = setTimeout(() => {
      setProjects(mockProjects);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // 筛选和排序项目
  const filteredProjects = projects
    .filter((project) => {
      if (filter.tab === 'created') return !project.isCollaborative;
      if (filter.tab === 'collaborative') return project.isCollaborative;
      if (filter.tab === 'archived') return project.status === 'archived';
      return true;
    })
    .filter((project) =>
      project.name.toLowerCase().includes(filter.search.toLowerCase())
    )
    .sort((a, b) => {
      if (filter.sortBy === 'lastEdit') {
        return new Date(b.lastEditTime).getTime() - new Date(a.lastEditTime).getTime();
      }
      if (filter.sortBy === 'createdAt') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return a.name.localeCompare(b.name);
    });

  // 格式化时间
  const formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  // 删除项目
  const handleDelete = () => {
    if (!deleteProjectId) return;
    setProjects(projects.filter((p) => p.id !== deleteProjectId));
    setDeleteProjectId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-gray-900">短视频编辑器</span>
            </div>

            {/* 导航 */}
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>}
                onClick={() => navigate('/templates')}
              >
                新建项目
              </Button>

              <button
                className="text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => navigate('/assets')}
              >
                素材库
              </button>

              {/* 用户头像 */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="focus:outline-none"
                >
                  <Avatar name="用户" />
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => navigate('/profile')}
                    >
                      个人中心
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => navigate('/team')}
                    >
                      团队管理
                    </button>
                    <hr className="my-1 border-gray-200" />
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      onClick={() => navigate('/login')}
                    >
                      退出登录
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 筛选区 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            {/* 搜索框 */}
            <div className="relative">
              <input
                type="text"
                placeholder="搜索项目名称"
                value={filter.search}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                className="w-64 pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* 筛选标签 */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              {(['all', 'created', 'collaborative', 'archived'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter({ ...filter, tab })}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    filter.tab === tab
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'all' && '全部'}
                  {tab === 'created' && '我创建的'}
                  {tab === 'collaborative' && '协作项目'}
                  {tab === 'archived' && '已归档'}
                </button>
              ))}
            </div>
          </div>

          {/* 排序下拉 */}
          <select
            value={filter.sortBy}
            onChange={(e) => setFilter({ ...filter, sortBy: e.target.value as ProjectFilterState['sortBy'] })}
            className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          >
            <option value="lastEdit">最近编辑</option>
            <option value="createdAt">创建时间</option>
            <option value="name">名称</option>
          </select>
        </div>

        {/* 项目列表 */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          // 空状态
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">还没有项目</h3>
            <p className="text-gray-500 mb-6">创建您的第一个项目，开始制作精彩视频</p>
            <Button variant="primary" onClick={() => navigate('/templates')}>
              创建第一个项目
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                onClick={() => navigate(`/editor/${project.id}`)}
              >
                {/* 封面 */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.coverUrl}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {project.isCollaborative && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-blue-500 text-white text-xs font-medium rounded-full">
                      协作
                    </span>
                  )}
                  {project.status === 'archived' && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-gray-500 text-white text-xs font-medium rounded-full">
                      已归档
                    </span>
                  )}
                  {/* Hover操作 */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/editor/${project.id}`);
                      }}
                    >
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      className="p-2 bg-white rounded-lg hover:bg-red-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteProjectId(project.id);
                      }}
                    >
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* 信息 */}
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 truncate mb-2">{project.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{formatTime(project.lastEditTime)}</span>
                    {project.collaborators.length > 0 && (
                      <AvatarGroup
                        avatars={project.collaborators.map((c) => ({ name: c.nickname }))}
                        max={3}
                        size="sm"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 删除确认模态框 */}
      <Modal
        isOpen={!!deleteProjectId}
        onClose={() => setDeleteProjectId(null)}
        title="删除项目"
        maxWidth="sm"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">确定要删除这个项目吗？此操作不可撤销。</p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleteProjectId(null)}>
              取消
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              删除
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
