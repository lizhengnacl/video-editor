/**
 * 编辑器页面（核心页面）
 * 三栏布局：左侧素材库面板、中间预览区、右侧属性面板、底部时间轴
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import type { Project, Track, TimelineClip, MediaAsset } from '../types';

// 模拟项目数据
const mockProject: Project = {
  id: '1',
  name: '未命名项目',
  coverUrl: '',
  aspectRatio: '9:16',
  lastEditTime: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  isCollaborative: false,
  collaborators: [],
  status: 'active',
  version: 1,
};

// 模拟轨道数据
const mockTracks: Track[] = [
  {
    id: 'video-1',
    type: 'video',
    name: '视频轨道 1',
    isLocked: false,
    isMuted: false,
    isVisible: true,
    clips: [
      {
        id: 'clip-1',
        type: 'video',
        trackId: 'video-1',
        startTime: 0,
        duration: 5,
        assetId: 'asset-1',
        properties: { opacity: 100, scale: 100 },
      },
      {
        id: 'clip-2',
        type: 'video',
        trackId: 'video-1',
        startTime: 5,
        duration: 3,
        assetId: 'asset-2',
        properties: { opacity: 100, scale: 100 },
      },
    ],
  },
  {
    id: 'text-1',
    type: 'text',
    name: '文字轨道 1',
    isLocked: false,
    isMuted: false,
    isVisible: true,
    clips: [
      {
        id: 'clip-3',
        type: 'text',
        trackId: 'text-1',
        startTime: 1,
        duration: 4,
        content: '春季新品',
        properties: { fontSize: 24, color: '#ffffff' },
      },
    ],
  },
  {
    id: 'audio-1',
    type: 'audio',
    name: '音频轨道 1',
    isLocked: false,
    isMuted: false,
    isVisible: true,
    clips: [
      {
        id: 'clip-4',
        type: 'audio',
        trackId: 'audio-1',
        startTime: 0,
        duration: 8,
        assetId: 'audio-asset-1',
        properties: { volume: 80 },
      },
    ],
  },
];

// 模拟素材
const mockAssets: MediaAsset[] = [
  { id: 'a1', name: '视频1.mp4', type: 'video', url: '', fileSize: 1024 * 1024 * 10, createdAt: '' },
  { id: 'a2', name: '视频2.mp4', type: 'video', url: '', fileSize: 1024 * 1024 * 15, createdAt: '' },
  { id: 'a3', name: '图片1.jpg', type: 'image', url: '', fileSize: 1024 * 1024 * 2, createdAt: '' },
  { id: 'a4', name: '音乐1.mp3', type: 'audio', url: '', fileSize: 1024 * 1024 * 5, createdAt: '' },
];

export const Editor: React.FC = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [project, setProject] = useState<Project>(mockProject);
  const [tracks, setTracks] = useState<Track[]>(mockTracks);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'my' | 'video' | 'image' | 'audio' | 'text' | 'effect'>('my');
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '1:1'>('9:16');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isEditingName, setIsEditingName] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const tracksContainerRef = useRef<HTMLDivElement>(null);

  const totalDuration = 15;

  // 自动保存
  useEffect(() => {
    const timer = setInterval(() => {
      setIsSaving(true);
      setTimeout(() => setIsSaving(false), 1000);
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // 播放控制
  useEffect(() => {
    let animationId: number;
    if (isPlaying) {
      const startTime = Date.now() - currentTime * 1000;
      const animate = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed >= totalDuration) {
          setCurrentTime(totalDuration);
          setIsPlaying(false);
        } else {
          setCurrentTime(elapsed);
          animationId = requestAnimationFrame(animate);
        }
      };
      animationId = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationId);
  }, [isPlaying, currentTime, totalDuration]);

  // 撤销/重做（简化版）
  const handleUndo = () => {
    // TODO: 实现撤销
  };

  const handleRedo = () => {
    // TODO: 实现重做
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // 获取轨道颜色
  const getTrackColor = (type: Track['type']) => {
    switch (type) {
      case 'video': return 'bg-purple-500';
      case 'audio': return 'bg-green-500';
      case 'text': return 'bg-amber-500';
      case 'effect': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // 获取片段颜色
  const getClipColor = (type: TimelineClip['type']) => {
    switch (type) {
      case 'video': return 'bg-purple-500 hover:bg-purple-600';
      case 'image': return 'bg-blue-500 hover:bg-blue-600';
      case 'audio': return 'bg-green-500 hover:bg-green-600';
      case 'text': return 'bg-amber-500 hover:bg-amber-600';
      case 'effect': return 'bg-red-500 hover:bg-red-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* 顶部工具栏 */}
      <header className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowLeaveConfirm(true)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          {/* 项目名称 */}
          <div className="flex items-center gap-2">
            {isEditingName ? (
              <input
                type="text"
                value={project.name}
                onChange={(e) => setProject({ ...project, name: e.target.value })}
                onBlur={() => setIsEditingName(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                autoFocus
                className="bg-gray-700 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <button
                onClick={() => setIsEditingName(true)}
                className="text-sm font-medium hover:text-blue-400 transition-colors"
              >
                {project.name}
              </button>
            )}
            <span className="text-xs text-gray-500">
              {isSaving ? '保存中...' : '已保存'}
            </span>
          </div>

          {/* 撤销/重做 */}
          <div className="flex items-center gap-1 ml-4">
            <button onClick={handleUndo} className="p-1.5 hover:bg-gray-700 rounded">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </button>
            <button onClick={handleRedo} className="p-1.5 hover:bg-gray-700 rounded">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* 画面比例 */}
          <div className="flex items-center gap-1 bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setAspectRatio('9:16')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                aspectRatio === '9:16' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              9:16
            </button>
            <button
              onClick={() => setAspectRatio('1:1')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                aspectRatio === '1:1' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              1:1
            </button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            预览
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowExportModal(true)}
          >
            导出
          </Button>
        </div>
      </header>

      {/* 主编辑区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 左侧素材库面板 */}
        <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col shrink-0">
          {/* Tab导航 */}
          <div className="flex border-b border-gray-700">
            {(['my', 'video', 'image', 'audio', 'text', 'effect'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-xs font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'my' && '我的'}
                {tab === 'video' && '视频'}
                {tab === 'image' && '图片'}
                {tab === 'audio' && '音乐'}
                {tab === 'text' && '文字'}
                {tab === 'effect' && '特效'}
              </button>
            ))}
          </div>

          {/* 素材列表 */}
          <div className="flex-1 overflow-y-auto p-3">
            <div className="mb-3">
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>}
              >
                上传素材
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {mockAssets
                .filter((a) => activeTab === 'my' || a.type === activeTab || activeTab === 'text' || activeTab === 'effect')
                .map((asset) => (
                  <div
                    key={asset.id}
                    draggable
                    className="bg-gray-700 rounded-lg p-2 cursor-move hover:bg-gray-600 transition-colors"
                  >
                    <div className="aspect-video bg-gray-600 rounded mb-2 flex items-center justify-center">
                      {asset.type === 'video' && (
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                      {asset.type === 'image' && (
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      )}
                      {asset.type === 'audio' && (
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                      )}
                    </div>
                    <p className="text-xs text-gray-300 truncate">{asset.name}</p>
                  </div>
                ))}
            </div>
          </div>
        </aside>

        {/* 中间预览区 */}
        <div className="flex-1 flex flex-col bg-gray-950">
          {/* 预览窗口 */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div
              className={`relative bg-gray-800 rounded-lg overflow-hidden shadow-2xl ${
                aspectRatio === '9:16' ? 'aspect-[9/16] h-full max-h-[600px]' : 'aspect-square h-full max-h-[500px]'
              }`}
            >
              <img
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop"
                alt="Preview"
                className="w-full h-full object-cover"
              />
              {/* 播放按钮 */}
              {!isPlaying && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
                >
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-900 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </button>
              )}
              {/* 时间显示 */}
              <div className="absolute bottom-4 right-4 bg-black/70 px-3 py-1 rounded text-sm font-mono">
                {formatTime(currentTime)} / {formatTime(totalDuration)}
              </div>
            </div>
          </div>

          {/* 时间轴 */}
          <div className="h-64 bg-gray-800 border-t border-gray-700 flex flex-col">
            {/* 时间轴工具栏 */}
            <div className="h-10 border-b border-gray-700 flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 hover:bg-gray-700 rounded"
                >
                  {isPlaying ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
                <span className="text-xs font-mono text-gray-400">
                  {formatTime(currentTime)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">缩放</span>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-24"
                />
              </div>
            </div>

            {/* 轨道列表 - 使用 relative 定位作为播放指针的参照 */}
            <div className="flex-1 overflow-auto p-4 relative" ref={timelineRef}>
              {/* 时间刻度 */}
              <div className="h-6 border-b border-gray-700 mb-2 relative" style={{ minWidth: `${totalDuration * 50 * zoom}px`, marginLeft: '136px' }}>
                {Array.from({ length: totalDuration + 1 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 h-full border-l border-gray-600 text-xs text-gray-500 pl-1"
                    style={{ left: `${i * 50 * zoom}px` }}
                  >
                    {i}s
                  </div>
                ))}
              </div>

              {/* 轨道 */}
              <div className="space-y-2" ref={tracksContainerRef}>
                {tracks.map((track) => (
                  <div key={track.id} className="flex items-center gap-2">
                    {/* 轨道信息 */}
                    <div className="w-[136px] shrink-0 flex items-center justify-between px-2 py-2 bg-gray-700 rounded">
                      <span className="text-xs text-gray-300 truncate">{track.name}</span>
                      <div className="flex items-center gap-1">
                        <button className="p-0.5 hover:bg-gray-600 rounded">
                          <svg className={`w-3 h-3 ${track.isVisible ? 'text-blue-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button className="p-0.5 hover:bg-gray-600 rounded">
                          <svg className={`w-3 h-3 ${!track.isMuted ? 'text-blue-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* 片段轨道 */}
                    <div
                      className="flex-1 h-10 bg-gray-700/50 rounded relative"
                      style={{ minWidth: `${totalDuration * 50 * zoom}px` }}
                    >
                      {track.clips.map((clip) => (
                        <div
                          key={clip.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedClipId(clip.id);
                          }}
                          className={`absolute top-1 h-8 rounded cursor-pointer transition-all pointer-events-auto ${getClipColor(clip.type)} ${
                            selectedClipId === clip.id ? 'ring-2 ring-white' : ''
                          }`}
                          style={{
                            left: `${clip.startTime * 50 * zoom}px`,
                            width: `${clip.duration * 50 * zoom}px`,
                          }}
                        >
                          <span className="text-xs text-white px-2 truncate block leading-8 select-none">
                            {clip.type === 'text' ? clip.content : `${clip.type} clip`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* 播放指针 - 放在单独的层级，使用 pointer-events-none 避免阻挡点击 */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20 pointer-events-none"
                style={{ left: `${currentTime * 50 * zoom + 136}px` }}
              >
                <div className="absolute -top-1 -left-1.5 w-4 h-4 bg-red-500 rounded-full shadow-lg" />
              </div>
            </div>
          </div>
        </div>

        {/* 右侧属性面板 */}
        <aside className="w-72 bg-gray-800 border-l border-gray-700 flex flex-col shrink-0">
          <div className="h-10 border-b border-gray-700 flex items-center px-4">
            <h3 className="text-sm font-medium">属性</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {selectedClipId ? (
              <div className="space-y-6">
                {/* 选中片段的属性 */}
                <div>
                  <label className="text-xs text-gray-400 block mb-2">时长 (秒)</label>
                  <input
                    type="number"
                    defaultValue={5}
                    className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-2">开始时间 (秒)</label>
                  <input
                    type="number"
                    defaultValue={0}
                    className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-2">透明度</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="100"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-2">缩放</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    defaultValue="100"
                    className="w-full"
                  />
                </div>

                <hr className="border-gray-700" />

                <div>
                  <label className="text-xs text-gray-400 block mb-2">旋转</label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    defaultValue="0"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-2">滤镜</label>
                  <select className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
                    <option>无</option>
                    <option>黑白</option>
                    <option>复古</option>
                    <option>鲜艳</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <svg className="w-12 h-12 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                <p className="text-sm text-gray-500">请选择要编辑的元素</p>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* 导出设置模态框 */}
      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="导出设置"
        maxWidth="sm"
      >
        <div className="p-6 space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-3">导出格式</label>
            <div className="flex gap-3">
              <button className="flex-1 py-3 border-2 border-blue-500 bg-blue-50 rounded-lg text-sm font-medium text-blue-700">
                9:16 竖屏
              </button>
              <button className="flex-1 py-3 border-2 border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-gray-300">
                1:1 方形
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-3">视频质量</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="quality" className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">高清 (720P)</p>
                  <p className="text-xs text-gray-500">文件较小，适合快速分享</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                <input type="radio" name="quality" defaultChecked className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">超清 (1080P)</p>
                  <p className="text-xs text-gray-500">画质清晰，推荐选择</p>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <Button variant="primary" className="w-full">
              开始导出
            </Button>
          </div>
        </div>
      </Modal>

      {/* 离开确认模态框 */}
      <Modal
        isOpen={showLeaveConfirm}
        onClose={() => setShowLeaveConfirm(false)}
        title="确认离开"
        maxWidth="sm"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">确定要返回首页吗？未保存的更改将自动保存。</p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setShowLeaveConfirm(false)}>
              取消
            </Button>
            <Button variant="primary" onClick={() => navigate('/')}>离开</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};