/**
 * 素材库管理页面
 * 分类管理已上传的素材
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Skeleton } from '../components/Skeleton';
import { Modal } from '../components/Modal';
import type { MediaAsset, AssetFilterState } from '../types';

// 模拟素材数据
const mockAssets: MediaAsset[] = [
  {
    id: '1',
    name: '产品展示视频1.mp4',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop',
    duration: 15,
    width: 1080,
    height: 1920,
    fileSize: 25 * 1024 * 1024,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: '产品图片1.jpg',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
    width: 1080,
    height: 1920,
    fileSize: 2 * 1024 * 1024,
    createdAt: '2024-01-14T14:30:00Z',
  },
  {
    id: '3',
    name: '背景音乐.mp3',
    type: 'audio',
    url: '',
    duration: 180,
    fileSize: 5 * 1024 * 1024,
    createdAt: '2024-01-13T09:00:00Z',
  },
  {
    id: '4',
    name: '美食特写.mp4',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop',
    duration: 20,
    width: 1080,
    height: 1920,
    fileSize: 30 * 1024 * 1024,
    createdAt: '2024-01-12T16:00:00Z',
  },
];

export const AssetLibrary: React.FC = () => {
  const navigate = useNavigate();
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<AssetFilterState>({
    category: 'all',
    search: '',
  });
  const [selectedAssets, setSelectedAssets] = useState<Set<string>>(new Set());
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // 模拟加载素材
  useEffect(() => {
    const timer = setTimeout(() => {
      setAssets(mockAssets);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // 筛选素材
  const filteredAssets = assets.filter((asset) => {
    if (filter.category !== 'all' && asset.type !== filter.category) return false;
    if (filter.search && !asset.name.toLowerCase().includes(filter.search.toLowerCase())) return false;
    return true;
  });

  // 格式化文件大小
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // 格式化时长
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // 格式化时间
  const formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleDateString('zh-CN');
  };

  // 选择/取消选择
  const toggleSelection = (id: string) => {
    const newSelected = new Set(selectedAssets);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedAssets(newSelected);
  };

  // 全选
  const selectAll = () => {
    if (selectedAssets.size === filteredAssets.length) {
      setSelectedAssets(new Set());
    } else {
      setSelectedAssets(new Set(filteredAssets.map((a) => a.id)));
    }
  };

  // 删除选中
  const handleDelete = () => {
    setAssets(assets.filter((a) => !selectedAssets.has(a.id)));
    setSelectedAssets(new Set());
  };

  // 上传素材
  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      // TODO: 实际上传逻辑
    }, 1500);
  };

  // 获取类型图标
  const getTypeIcon = (type: MediaAsset['type']) => {
    switch (type) {
      case 'video':
        return (
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        );
      case 'image':
        return (
          <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'audio':
        return (
          <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <h1 className="text-xl font-semibold text-gray-900">素材库</h1>
            </div>

            <Button
              variant="primary"
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>}
              loading={isUploading}
              onClick={handleUpload}
            >
              上传素材
            </Button>
          </div>
        </div>
      </header>

      {/* 分类导航和搜索 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* 分类Tab */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              {(['all', 'video', 'image', 'audio'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter({ ...filter, category: cat })}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    filter.category === cat
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {cat === 'all' && '全部'}
                  {cat === 'video' && '视频'}
                  {cat === 'image' && '图片'}
                  {cat === 'audio' && '音乐'}
                </button>
              ))}
            </div>

            {/* 搜索框 */}
            <div className="relative">
              <input
                type="text"
                placeholder="搜索素材名称"
                value={filter.search}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                className="w-64 pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 批量操作栏 */}
      {selectedAssets.size > 0 && (
        <div className="bg-blue-50 border-b border-blue-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">
                已选择 {selectedAssets.size} 个素材
              </span>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={selectAll}>
                  全选
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelectedAssets(new Set())}>
                  取消选择
                </Button>
                <Button variant="danger" size="sm" onClick={handleDelete}>
                  删除选中
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 素材列表 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 p-4">
                <Skeleton className="aspect-square rounded-lg mb-3" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredAssets.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无素材</h3>
            <p className="text-gray-500 mb-6">点击上方"上传素材"按钮开始上传</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-all"
              >
                {/* 缩略图 */}
                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  {asset.type === 'video' || asset.type === 'image' ? (
                    <>
                      <img
                        src={asset.thumbnailUrl}
                        alt={asset.name}
                        className="w-full h-full object-cover"
                      />
                      {asset.type === 'video' && asset.duration && (
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-xs rounded">
                          {formatDuration(asset.duration)}
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      {getTypeIcon(asset.type)}
                    </div>
                  )}

                  {/* 选择框 */}
                  <div className="absolute top-2 left-2">
                    <input
                      type="checkbox"
                      checked={selectedAssets.has(asset.id)}
                      onChange={() => toggleSelection(asset.id)}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </div>

                  {/* Hover操作 */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                      onClick={() => setPreviewAsset(asset)}
                    >
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button
                      className="p-2 bg-white rounded-lg hover:bg-red-50 transition-colors"
                      onClick={() => {
                        setSelectedAssets(new Set([asset.id]));
                        handleDelete();
                      }}
                    >
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* 信息 */}
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 truncate text-sm mb-1">{asset.name}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{formatFileSize(asset.fileSize)}</span>
                    <span>{formatTime(asset.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 预览模态框 */}
      <Modal
        isOpen={!!previewAsset}
        onClose={() => setPreviewAsset(null)}
        title={previewAsset?.name}
        maxWidth="lg"
      >
        {previewAsset && (
          <div className="p-6">
            {previewAsset.type === 'video' || previewAsset.type === 'image' ? (
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                <img
                  src={previewAsset.thumbnailUrl}
                  alt={previewAsset.name}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                {getTypeIcon(previewAsset.type)}
                <span className="ml-2 text-gray-500">音频文件</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">文件类型</span>
                <p className="text-gray-900 capitalize">{previewAsset.type}</p>
              </div>
              <div>
                <span className="text-gray-500">文件大小</span>
                <p className="text-gray-900">{formatFileSize(previewAsset.fileSize)}</p>
              </div>
              {previewAsset.width && (
                <div>
                  <span className="text-gray-500">分辨率</span>
                  <p className="text-gray-900">{previewAsset.width} x {previewAsset.height}</p>
                </div>
              )}
              {previewAsset.duration && (
                <div>
                  <span className="text-gray-500">时长</span>
                  <p className="text-gray-900">{formatDuration(previewAsset.duration)}</p>
                </div>
              )}
              <div>
                <span className="text-gray-500">上传时间</span>
                <p className="text-gray-900">{formatTime(previewAsset.createdAt)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
