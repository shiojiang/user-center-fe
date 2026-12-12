/**
 * Mock 工具函数和数据
 * 所有 mock 文件共享的公共数据和方法
 */

// 默认用户信息：对齐后端 getSafetyUser 返回的 User 字段
export const defaultUser = {
  id: 1,
  username: 'Serati Ma',
  userAccount: 'admin',
  avatarUrl:
    'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
  gender: 0,
  phone: '0752-268888888',
  email: 'antdesign@alipay.com',
  userStatus: 0,
  userRole: 1,
  createTime: '2024-01-01 00:00:00',
};

/** 模拟异步延迟 */
export const waitTime = (time: number = 100): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};
