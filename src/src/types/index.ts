/**
 * 类型定义文件
 * 定义应用中使用的主要类型和接口
 */

// 用户类型
export interface User {
  id: string;
  nickname: string;
  avatar: string;
  phone?: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
}

// 项目类型
export interface Project {
  id: string;
  name: string;
  coverUrl: string;
  aspectRatio: '9:16' | '1:1';
  lastEditTime: string;
  createdAt: string;
  isCollaborative: boolean;
  collaborators: Collaborator[];
  status: 'active' | 'archived';
  version: number;
}

// 协作者类型
export interface Collaborator {
  id: string;
  nickname: string;
  avatar: string;
  role: 'admin' | 'editor' | 'viewer';
  isOnline: boolean;
  lastSeenAt: string;
}

// 素材类型
export interface MediaAsset {
  id: string;
  name: string;
  type: 'video' | 'image' | 'audio';
  url: string;
  thumbnailUrl?: string;
  duration?: number;
  width?: number;
  height?: number;
  fileSize: number;
  createdAt: string;
}

// 模板类型
export interface Template {
  id: string;
  name: string;
  category: 'clothing' | 'food' | 'beauty' | 'other';
  scenario: 'introduction' | 'tutorial' | 'promotion';
  coverUrl: string;
  previewUrl: string;
  duration: number;
  aspectRatio: '9:16' | '1:1';
  requiredAssets: number;
  tags: string[];
  isPremium: boolean;
}

// 时间轴片段类型
export interface TimelineClip {
  id: string;
  type: 'video' | 'image' | 'text' | 'audio' | 'effect';
  trackId: string;
  startTime: number;
  duration: number;
  assetId?: string;
  content?: string;
  properties: ClipProperties;
}

// 片段属性
export interface ClipProperties {
  // 通用属性
  opacity?: number;
  
  // 视频/图片属性
  scale?: number;
  rotation?: number;
  filter?: string;
  crop?: CropArea;
  
  // 文字属性
  fontFamily?: string;
  fontSize?: number;
  color?: string;
  textAlign?: 'left' | 'center' | 'right';
  animation?: string;
  
  // 音频属性
  volume?: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  loop?: boolean;
}

// 裁剪区域
export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

// 轨道类型
export interface Track {
  id: string;
  type: 'video' | 'audio' | 'text' | 'effect';
  name: string;
  isLocked: boolean;
  isMuted: boolean;
  isVisible: boolean;
  clips: TimelineClip[];
}

// 版本历史类型
export interface VersionHistory {
  id: string;
  version: number;
  createdAt: string;
  createdBy: User;
  description: string;
  snapshot: string;
}

// 导出设置类型
export interface ExportSettings {
  format: '9:16' | '1:1';
  quality: '720p' | '1080p';
  filename?: string;
}

// 导出任务类型
export interface ExportJob {
  id: string;
  projectId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  settings: ExportSettings;
  downloadUrl?: string;
  shareUrl?: string;
  createdAt: string;
  completedAt?: string;
  errorMessage?: string;
}

// 团队类型
export interface Team {
  id: string;
  name: string;
  ownerId: string;
  members: TeamMember[];
  inviteCode: string;
  inviteExpiry: string;
  createdAt: string;
}

// 团队成员类型
export interface TeamMember {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  role: 'admin' | 'editor' | 'viewer';
  joinedAt: string;
}

// 登录表单状态
export interface LoginFormState {
  phone: string;
  verificationCode: string;
  countdown: number;
  isLoading: boolean;
  error: string | null;
}

// 项目筛选状态
export interface ProjectFilterState {
  search: string;
  tab: 'all' | 'created' | 'collaborative' | 'archived';
  sortBy: 'lastEdit' | 'createdAt' | 'name';
}

// 编辑器状态
export interface EditorState {
  project: Project | null;
  tracks: Track[];
  currentTime: number;
  totalDuration: number;
  selectedClipId: string | null;
  isPlaying: boolean;
  zoom: number;
  isSaving: boolean;
  lastSavedAt: string | null;
}

// 素材库筛选状态
export interface AssetFilterState {
  category: 'all' | 'video' | 'image' | 'audio';
  search: string;
}

// 模板筛选状态
export interface TemplateFilterState {
  category: 'all' | 'clothing' | 'food' | 'beauty' | 'other';
  scenario: 'all' | 'introduction' | 'tutorial' | 'promotion';
}

// Toast消息类型
export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

// 路由参数类型
export type RouteParams = {
  projectId?: string;
  templateId?: string;
};

// 快捷键映射
export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
  action: string;
  description: string;
}
