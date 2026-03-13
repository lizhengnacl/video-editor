/**
 * 团队协作管理页面
 * 管理团队成员和权限
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import { Skeleton } from '../components/Skeleton';
import type { Team, TeamMember } from '../types';

// 模拟团队数据
const mockTeam: Team = {
  id: 'team-1',
  name: '我的团队',
  ownerId: 'user-1',
  members: [
    {
      id: 'member-1',
      userId: 'user-1',
      nickname: '张三（我）',
      avatar: '',
      role: 'admin',
      joinedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'member-2',
      userId: 'user-2',
      nickname: '李四',
      avatar: '',
      role: 'editor',
      joinedAt: '2024-01-10T10:00:00Z',
    },
    {
      id: 'member-3',
      userId: 'user-3',
      nickname: '王五',
      avatar: '',
      role: 'viewer',
      joinedAt: '2024-01-12T14:30:00Z',
    },
  ],
  inviteCode: 'ABC123',
  inviteExpiry: '2024-01-22T00:00:00Z',
  createdAt: '2024-01-01T00:00:00Z',
};

export const Team: React.FC = () => {
  const navigate = useNavigate();
  const [team, setTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // 模拟加载团队数据
  useEffect(() => {
    const timer = setTimeout(() => {
      setTeam(mockTeam);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // 复制邀请链接
  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://example.com/invite/${team?.inviteCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 修改权限
  const handleChangeRole = (memberId: string, newRole: TeamMember['role']) => {
    if (!team) return;
    setTeam({
      ...team,
      members: team.members.map((m) =>
        m.id === memberId ? { ...m, role: newRole } : m
      ),
    });
  };

  // 移除成员
  const handleRemove = () => {
    if (!team || !showRemoveModal) return;
    setTeam({
      ...team,
      members: team.members.filter((m) => m.id !== showRemoveModal),
    });
    setShowRemoveModal(null);
  };

  // 获取角色显示名称
  const getRoleName = (role: TeamMember['role']) => {
    switch (role) {
      case 'admin':
        return '管理员';
      case 'editor':
        return '编辑者';
      case 'viewer':
        return '查看者';
    }
  };

  // 获取角色描述
  const getRoleDescription = (role: TeamMember['role']) => {
    switch (role) {
      case 'admin':
        return '可编辑、可删除、可邀请成员';
      case 'editor':
        return '可编辑项目';
      case 'viewer':
        return '仅可查看项目';
    }
  };

  // 格式化时间
  const formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-xl font-semibold text-gray-900">团队管理</h1>
            </div>

            <Button
              variant="primary"
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>}
              onClick={() => setShowInviteModal(true)}
            >
              邀请成员
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
                <Skeleton variant="circular" className="w-12 h-12" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-32 mb-2" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
            ))}
          </div>
        ) : team ? (
          <div className="space-y-4">
            {/* 成员列表 */}
            {team.members.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <Avatar name={member.nickname} size="lg" />

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900">{member.nickname}</h3>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      member.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : member.role === 'editor'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {getRoleName(member.role)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {getRoleDescription(member.role)} · 加入时间 {formatTime(member.joinedAt)}
                  </p>
                </div>

                {member.role !== 'admin' && (
                  <div className="flex items-center gap-2">
                    <select
                      value={member.role}
                      onChange={(e) => handleChangeRole(member.id, e.target.value as TeamMember['role'])}
                      className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="editor">编辑者</option>
                      <option value="viewer">查看者</option>
                    </select>
                    <button
                      onClick={() => setShowRemoveModal(member.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无团队成员</h3>
            <p className="text-gray-500 mb-6">邀请成员加入团队，开始协作</p>
            <Button variant="primary" onClick={() => setShowInviteModal(true)}>
              邀请成员
            </Button>
          </div>
        )}
      </main>

      {/* 邀请成员浮层 */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="邀请成员"
        maxWidth="md"
      >
        <div className="p-6">
          {/* 链接邀请 */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h4 className="font-medium text-gray-900 mb-2">链接邀请</h4>
            <p className="text-sm text-gray-500 mb-4">复制下方链接发送给团队成员，有效期7天</p>
            <div className="flex gap-3">
              <input
                type="text"
                value={`https://example.com/invite/${team?.inviteCode}`}
                readOnly
                className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600"
              />
              <Button
                variant={copied ? 'secondary' : 'primary'}
                onClick={handleCopyLink}
              >
                {copied ? '已复制' : '复制链接'}
              </Button>
            </div>
          </div>

          {/* 邮箱邀请 */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">邮箱邀请</h4>
            <p className="text-sm text-gray-500 mb-4">输入成员邮箱地址发送邀请</p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="请输入邮箱地址"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <Button variant="secondary">发送邀请</Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* 移除成员确认 */}
      <Modal
        isOpen={!!showRemoveModal}
        onClose={() => setShowRemoveModal(null)}
        title="移除成员"
        maxWidth="sm"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">确定要移除该成员吗？移除后该成员将无法访问团队项目。</p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setShowRemoveModal(null)}>
              取消
            </Button>
            <Button variant="danger" onClick={handleRemove}>
              移除
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
