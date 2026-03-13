/**
 * 骨架屏组件
 * 用于加载状态的占位展示
 */

import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rectangular',
}) => {
  const baseStyles = 'animate-pulse bg-gray-200';
  
  const variantStyles = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      style={{
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'skeleton 1.5s ease-in-out infinite',
      }}
    />
  );
};

// 项目卡片骨架屏
export const ProjectCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="aspect-video bg-gray-200" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-20" />
          <div className="flex -space-x-2">
            <Skeleton variant="circular" className="w-6 h-6" />
            <Skeleton variant="circular" className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

// 模板卡片骨架屏
export const TemplateCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="aspect-[9/16] bg-gray-200" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  );
};
