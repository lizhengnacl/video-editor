/**
 * 模板库页面
 * 展示可用的视频模板，支持分类筛选和预览
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { TemplateCardSkeleton } from '../components/Skeleton';
import type { Template, TemplateFilterState } from '../types';

// 模拟模板数据
const mockTemplates: Template[] = [
  {
    id: '1',
    name: '时尚服饰展示',
    category: 'clothing',
    scenario: 'introduction',
    coverUrl: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 15,
    aspectRatio: '9:16',
    requiredAssets: 5,
    tags: ['时尚', '服饰'],
    isPremium: false,
  },
  {
    id: '2',
    name: '美食种草教程',
    category: 'food',
    scenario: 'tutorial',
    coverUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 30,
    aspectRatio: '9:16',
    requiredAssets: 8,
    tags: ['美食', '教程'],
    isPremium: false,
  },
  {
    id: '3',
    name: '美妆产品推荐',
    category: 'beauty',
    scenario: 'introduction',
    coverUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 20,
    aspectRatio: '9:16',
    requiredAssets: 6,
    tags: ['美妆', '护肤'],
    isPremium: true,
  },
  {
    id: '4',
    name: '节日促销活动',
    category: 'other',
    scenario: 'promotion',
    coverUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 10,
    aspectRatio: '1:1',
    requiredAssets: 3,
    tags: ['促销', '节日'],
    isPremium: false,
  },
  {
    id: '5',
    name: '春季新款上架',
    category: 'clothing',
    scenario: 'promotion',
    coverUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 25,
    aspectRatio: '9:16',
    requiredAssets: 7,
    tags: ['春季', '新款'],
    isPremium: true,
  },
  {
    id: '6',
    name: '护肤步骤分享',
    category: 'beauty',
    scenario: 'tutorial',
    coverUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=600&fit=crop',
    previewUrl: '',
    duration: 35,
    aspectRatio: '9:16',
    requiredAssets: 10,
    tags: ['护肤', '步骤'],
    isPremium: false,
  },
];

export const TemplateLibrary: React.FC = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<TemplateFilterState>({
    category: 'all',
    scenario: 'all',
  });
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  // 模拟加载模板
  useEffect(() => {
    const timer = setTimeout(() => {
      setTemplates(mockTemplates);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // 筛选模板
  const filteredTemplates = templates.filter((template) => {
    if (filter.category !== 'all' && template.category !== filter.category) return false;
    if (filter.scenario !== 'all' && template.scenario !== filter.scenario) return false;
    return true;
  });

  // 使用模板
  const handleUseTemplate = (template: Template) => {
    // TODO: 创建项目
    navigate(`/editor/new?template=${template.id}`);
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
              <h1 className="text-xl font-semibold text-gray-900">选择模板</h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">没有找到合适的模板？</span>
              <Button variant="ghost" onClick={() => navigate('/editor/new')}>
                创建空白项目
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 分类导航 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* 一级分类 - 商品类型 */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium text-gray-500 mr-2">商品类型</span>
            {([
              { key: 'all', label: '全部' },
              { key: 'clothing', label: '服饰' },
              { key: 'food', label: '食品' },
              { key: 'beauty', label: '美妆' },
              { key: 'other', label: '其他' },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter({ ...filter, category: key })}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  filter.category === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* 二级分类 - 场景 */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500 mr-2">使用场景</span>
            {([
              { key: 'all', label: '全部' },
              { key: 'introduction', label: '商品介绍' },
              { key: 'tutorial', label: '种草教程' },
              { key: 'promotion', label: '促销活动' },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter({ ...filter, scenario: key })}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  filter.scenario === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 模板列表 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <TemplateCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无模板</h3>
            <p className="text-gray-500">当前分类下没有可用模板，请尝试其他分类</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                onClick={() => setSelectedTemplate(template)}
              >
                {/* 预览图 */}
                <div className="aspect-[9/16] relative overflow-hidden">
                  <img
                    src={template.coverUrl}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {template.isPremium && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-amber-500 text-white text-xs font-medium rounded-full">
                      会员
                    </span>
                  )}
                  {/* Hover操作 */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUseTemplate(template);
                      }}
                    >
                      使用此模板
                    </Button>
                    <button
                      className="text-white text-sm hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        // TODO: 预览
                      }}
                    >
                      预览效果
                    </button>
                  </div>
                  {/* 时长 */}
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-xs rounded">
                    {template.duration}s
                  </span>
                </div>

                {/* 信息 */}
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 truncate text-sm mb-1">{template.name}</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded">
                      {template.category === 'clothing' && '服饰'}
                      {template.category === 'food' && '食品'}
                      {template.category === 'beauty' && '美妆'}
                      {template.category === 'other' && '其他'}
                    </span>
                    <span className="text-xs text-gray-500">
                      需{template.requiredAssets}个素材
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 模板详情浮层 */}
      <Modal
        isOpen={!!selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        title={selectedTemplate?.name}
        maxWidth="lg"
      >
        {selectedTemplate && (
          <div className="flex flex-col md:flex-row gap-6 p-6">
            {/* 预览区 */}
            <div className="flex-1">
              <div className="aspect-[9/16] max-w-sm mx-auto bg-gray-900 rounded-lg overflow-hidden">
                <img
                  src={selectedTemplate.coverUrl}
                  alt={selectedTemplate.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 信息区 */}
            <div className="w-full md:w-72 space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">适用场景</h4>
                <p className="text-gray-900">
                  {selectedTemplate.scenario === 'introduction' && '商品介绍'}
                  {selectedTemplate.scenario === 'tutorial' && '种草教程'}
                  {selectedTemplate.scenario === 'promotion' && '促销活动'}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">视频时长</h4>
                <p className="text-gray-900">{selectedTemplate.duration} 秒</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">画面比例</h4>
                <p className="text-gray-900">{selectedTemplate.aspectRatio === '9:16' ? '竖屏 9:16' : '方形 1:1'}</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">所需素材</h4>
                <p className="text-gray-900">{selectedTemplate.requiredAssets} 个素材位</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">标签</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => handleUseTemplate(selectedTemplate)}
                >
                  使用此模板
                </Button>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setSelectedTemplate(null)}
                >
                  取消
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
