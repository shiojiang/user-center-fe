import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';

import { message, notification } from 'antd';

// 错误处理方案： 错误类型
enum ErrorShowType {
  SILENT = 0,
  WARN_MESSAGE = 1,
  ERROR_MESSAGE = 2,
  NOTIFICATION = 3,
  REDIRECT = 9,
}
// 兼容两种响应格式：后端 BaseResponse（code 非 0 为错误）与旧 success 格式
interface ResponseStructure {
  code?: number;
  message?: string;
  description?: string;
  success?: boolean;
  data: unknown;
  errorCode?: number;
  errorMessage?: string;
  showType?: ErrorShowType;
}

/** 把后端响应转换为统一的业务错误并抛出，errorThrower 与响应拦截器共用 */
const throwBizError = (res: unknown) => {
  const response = res as ResponseStructure;
  if (!response || typeof response !== 'object') {
    return;
  }

  // 后端 BaseResponse：code 非 0 视为业务错误（mock / 裸数据无 code 字段时跳过）
  if ('code' in response && response.code !== 0) {
    // description 是后端的具体原因（如"账户不能重复"），优先展示；message 是笼统分类
    const errorMessage = response.description || response.message;
    const error: any = new Error(errorMessage);
    error.name = 'BizError';
    error.info = {
      errorCode: response.code,
      errorMessage,
      showType: response.code === 40100 ? ErrorShowType.REDIRECT : undefined,
      data: response.data,
    };
    throw error;
  }

  // 兼容旧 success: false 格式（mock 与历史接口）
  if (response.success !== false) {
    return;
  }
  const { data, errorCode, errorMessage, showType } = response;
  const error: any = new Error(errorMessage);
  error.name = 'BizError';
  error.info = { errorCode, errorMessage, showType, data };
  throw error;
};

/**
 * @name 错误处理
 * pro 自带的错误处理， 可以在这里做自己的改动
 * @doc https://umijs.org/docs/max/request#配置
 */
export const errorConfig: RequestConfig = {
  // 错误处理： umi@3 的错误处理方案。
  errorConfig: {
    // 错误抛出
    errorThrower: throwBizError,
    // 错误接收及处理
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) throw error;
      // 我们的 errorThrower 抛出的错误。
      if (error.name === 'BizError') {
        const errorInfo: ResponseStructure | undefined = error.info;
        if (errorInfo) {
          const { errorMessage, errorCode } = errorInfo;
          switch (errorInfo.showType) {
            case ErrorShowType.SILENT:
              // do nothing
              break;
            case ErrorShowType.WARN_MESSAGE:
              message.warning(errorMessage);
              break;
            case ErrorShowType.ERROR_MESSAGE:
              message.error(errorMessage);
              break;
            case ErrorShowType.NOTIFICATION:
              notification.open({
                title: errorCode,
                description: errorMessage,
              });
              break;
            case ErrorShowType.REDIRECT:
              window.location.href = '/user/login';
              break;
            default:
              message.error(errorMessage);
          }
        }
      } else if (error.response) {
        // Axios 的错误
        // 请求成功发出且服务器也响应了状态码，但状态代码超出了 2xx 的范围
        message.error(`Response status:${error.response.status}`);
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        message.error('网络不可用，请检查网络连接后重试。');
      } else if (error.request) {
        message.error('None response! Please retry.');
      } else {
        message.error('Request error, please retry.');
      }
    },
  },

  // 请求拦截器
  requestInterceptors: [
    (config: RequestOptions) => {
      // 拦截请求配置，进行个性化处理。
      // 示例：为请求附加 token（按需启用）
      // const token = localStorage.getItem('token');
      // if (token) {
      //   config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
      // }
      return config;
    },
  ],

  // 响应拦截器
  // Umi 内置的 errorThrower 仅在 success === false 时触发，后端 BaseResponse 用 code 表示错误，
  // 因此这里按 code !== 0 主动抛出，让业务错误进入统一的 errorHandler
  responseInterceptors: [
    (response) => {
      const data = response?.data;
      if (
        data &&
        typeof data === 'object' &&
        'code' in data &&
        (data as unknown as ResponseStructure).code !== 0
      ) {
        throwBizError(data);
      }
      return response;
    },
  ],
};
