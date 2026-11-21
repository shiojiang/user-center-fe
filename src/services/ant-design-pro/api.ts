// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** 获取当前的用户 GET /api/user/current（代理剥除 /api 后转发到后端 /user/current） */
export async function currentUser(options?: { [key: string]: any }) {
  return request<API.CurrentUser>('/api/user/current', {
    method: 'GET',
    ...(options || {}),
  });
}

/** 退出登录接口 POST /api/login/outLogin */
export async function outLogin(options?: { [key: string]: any }) {
  return request<Record<string, any>>('/api/login/outLogin', {
    method: 'POST',
    ...(options || {}),
  });
}

/** 登录接口 POST /api/user/login（代理剥除 /api 后转发到后端 /user/login） */
export async function login(body: API.LoginParams, options?: { [key: string]: any }) {
  return request<API.CurrentUser | null>('/api/user/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 注册接口 POST /api/user/register */
export async function register(
  body: API.RegisterParams,
  options?: { [key: string]: any },
) {
  return request<number>('/api/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 此处后端没有提供注释 GET /api/notices */
export async function getNotices(options?: { [key: string]: any }) {
  return request<API.NoticeIconList>('/api/notices', {
    method: 'GET',
    ...(options || {}),
  });
}

/** 搜索用户 GET /api/user/search（后端仅管理员可用，返回脱敏 User 列表） */
export async function searchUsers(
  params: { username?: string },
  options?: { [key: string]: any },
) {
  return request<API.CurrentUser[]>('/api/user/search', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 删除用户 POST /api/user/delete（后端仅管理员可用） */
export async function deleteUser(id: number, options?: { [key: string]: any }) {
  return request<boolean>('/api/user/delete', {
    method: 'POST',
    params: { id },
    ...(options || {}),
  });
}
