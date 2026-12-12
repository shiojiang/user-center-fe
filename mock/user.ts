import type { Request, Response } from 'express';
import { waitTime, defaultUser } from './utils';

const { ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION } = process.env;

/** 当前登录态：'' 未登录 / 'admin' / 'user' */
let access = ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION === 'site' ? 'admin' : '';

// 与后端 BaseResponse 对齐：code 为 0 表示成功
const ok = <T>(data: T) => ({ code: 0, data, message: 'ok', description: '' });
const fail = (code: number, message: string) => ({
  code,
  data: null,
  message,
  description: '',
});

const isAdmin = () => access === 'admin';
const currentRole = () => (access === 'admin' ? 1 : 0);

const mockUsers = [
  { ...defaultUser, id: 1, username: 'Serati Ma', userAccount: 'admin', userRole: 1 },
  { ...defaultUser, id: 2, username: 'Regular User', userAccount: 'user', userRole: 0 },
  { ...defaultUser, id: 3, username: '张三', userAccount: 'zhangsan', userRole: 0 },
];
const deletedIds = new Set<number>();

// 代码中会兼容本地 service mock 以及部署站点的静态数据
export default {
  'GET /api/user/current': (_req: Request, res: Response) => {
    if (!access) {
      res.send(fail(40100, '未登录'));
      return;
    }
    res.send(
      ok({
        ...defaultUser,
        userAccount: access,
        userRole: currentRole(),
      }),
    );
  },

  'POST /api/user/login': async (req: Request, res: Response) => {
    const { userPassword, userAccount, type } = req.body;
    await waitTime(2000);
    if (userPassword === '123456' && userAccount === 'admin') {
      access = 'admin';
      res.send(ok({ ...defaultUser, userAccount, userRole: 1 }));
      return;
    }
    if (userPassword === '123456' && userAccount === 'user') {
      access = 'user';
      res.send(ok({ ...defaultUser, userAccount, userRole: 0 }));
      return;
    }
    if (type === 'mobile') {
      access = 'admin';
      res.send(ok({ ...defaultUser, userAccount: 'admin', userRole: 1 }));
      return;
    }
    access = '';
    res.send(fail(40000, '账号或密码错误'));
  },

  'POST /api/user/logout': (_req: Request, res: Response) => {
    access = '';
    res.send(ok(1));
  },

  'POST /api/user/register': (req: Request, res: Response) => {
    const { userAccount, userPassword, checkPassword } = req.body;
    if (!userAccount || !userPassword || userPassword !== checkPassword) {
      res.send(fail(40000, '请求参数错误'));
      return;
    }
    res.send(ok(mockUsers.length + 1));
  },

  'GET /api/user/search': (req: Request, res: Response) => {
    if (!isAdmin()) {
      res.send(fail(40300, '无权限'));
      return;
    }
    const username = String(req.query.username || '');
    const users = mockUsers.filter(
      (u) => !deletedIds.has(u.id) && u.username?.includes(username),
    );
    res.send(ok(users));
  },

  'POST /api/user/delete': (req: Request, res: Response) => {
    if (!isAdmin()) {
      res.send(fail(40300, '无权限'));
      return;
    }
    const id = Number(req.query.id);
    if (!id || id <= 0) {
      res.send(fail(40000, '请求参数错误'));
      return;
    }
    deletedIds.add(id);
    res.send(ok(true));
  },

  // 以下为模板遗留接口，等待 B6 精简时统一清理
  'GET /api/users': [
    {
      key: '1',
      name: 'John Brown',
      age: 32,
      address: 'New York No. 1 Lake Park',
    },
    {
      key: '2',
      name: 'Jim Green',
      age: 42,
      address: 'London No. 1 Lake Park',
    },
    {
      key: '3',
      name: 'Joe Black',
      age: 28,
      address: 'Sidney No. 1 Lake Park',
    },
  ],
  'GET /api/500': (_req: Request, res: Response) => {
    res.status(500).send({
      timestamp: 1513932555104,
      status: 500,
      error: 'error',
      message: 'error',
      path: '/base/category/list',
    });
  },
  'GET /api/404': (_req: Request, res: Response) => {
    res.status(404).send({
      timestamp: 1513932643431,
      status: 404,
      error: 'Not Found',
      message: 'No message available',
      path: '/base/category/list/2121212',
    });
  },
  'GET /api/403': (_req: Request, res: Response) => {
    res.status(403).send({
      timestamp: 1513932555104,
      status: 403,
      error: 'Forbidden',
      message: 'Forbidden',
      path: '/base/category/list',
    });
  },
  'GET /api/401': (_req: Request, res: Response) => {
    res.status(401).send({
      timestamp: 1513932555104,
      status: 401,
      error: 'Unauthorized',
      message: 'Unauthorized',
      path: '/base/category/list',
    });
  },

  'GET /api/login/captcha': async (_req: Request, res: Response) => {
    await waitTime(2000);
    return res.json('captcha-xxx');
  },
};
