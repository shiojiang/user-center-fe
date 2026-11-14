import { request } from '@umijs/max';

import type { RegisterParams } from './data';

/** 注册接口 POST /api/user/register，dev 代理去掉 /api 前缀后指向后端 /user/register */
export async function register(body: RegisterParams) {
  return request<number>('/api/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
  });
}
