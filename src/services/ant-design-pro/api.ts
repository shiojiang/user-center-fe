import { request } from '@umijs/max';

/** 统一解包后端 BaseResponse；业务错误（code 非 0）由 errorThrower 抛出 */
function unwrap<T>(response: API.BaseResponse<T> | null): T | undefined {
  return response?.data;
}

/** 获取当前的用户 GET /api/user/current（代理剥除 /api 后转发到后端 /user/current） */
export async function currentUser(options?: { [key: string]: any }) {
  const res = await request<API.BaseResponse<API.CurrentUser>>(
    '/api/user/current',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
  return unwrap(res);
}

/** 退出登录接口 POST /api/user/logout（代理剥除 /api 后转发到后端 /user/logout） */
export async function outLogin(options?: { [key: string]: any }) {
  const res = await request<API.BaseResponse<number>>('/api/user/logout', {
    method: 'POST',
    ...(options || {}),
  });
  return unwrap(res);
}

/** 登录接口 POST /api/user/login（代理剥除 /api 后转发到后端 /user/login） */
export async function login(
  body: API.LoginParams,
  options?: { [key: string]: any },
) {
  const res = await request<API.BaseResponse<API.CurrentUser>>(
    '/api/user/login',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
      ...(options || {}),
    },
  );
  return unwrap(res);
}

/** 注册接口 POST /api/user/register */
export async function register(
  body: API.RegisterParams,
  options?: { [key: string]: any },
) {
  const res = await request<API.BaseResponse<number>>('/api/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
  return unwrap(res);
}

/** 此处后端没有提供注释 GET /api/notices（仅 mock 提供，非 BaseResponse 格式） */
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
  const res = await request<API.BaseResponse<API.CurrentUser[]>>(
    '/api/user/search',
    {
      method: 'GET',
      params: {
        ...params,
      },
      ...(options || {}),
    },
  );
  return unwrap(res) ?? [];
}

/** 删除用户 POST /api/user/delete（后端仅管理员可用） */
export async function deleteUser(id: number, options?: { [key: string]: any }) {
  const res = await request<API.BaseResponse<boolean>>('/api/user/delete', {
    method: 'POST',
    params: { id },
    ...(options || {}),
  });
  return unwrap(res) ?? false;
}
