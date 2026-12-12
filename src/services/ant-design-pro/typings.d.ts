declare namespace API {
  /** 对齐后端统一响应 BaseResponse，code 为 0 表示成功 */
  type BaseResponse<T> = {
    code: number;
    data: T;
    message?: string;
    description?: string;
  };

  /** 对齐后端 user 表（com.shio.usercenter.model.domain.User） */
  type CurrentUser = {
    id?: number;
    username?: string;
    userAccount?: string;
    avatarUrl?: string;
    gender?: number;
    userPassword?: string;
    phone?: string;
    email?: string;
    /** 状态 0 - 正常 */
    userStatus?: number;
    /** 角色 0 - 普通 1 - 管理员 */
    userRole?: number;
    createTime?: string;
  };

  type LoginResult = {
    status?: string;
    type?: string;
    currentAuthority?: string;
  };

  /** TODO: 待后端提供分页接口后使用 */
  type PageParams = {
    current?: number;
    pageSize?: number;
  };

  type FakeCaptcha = {
    code?: number;
    status?: string;
  };

  /** 对齐后端 UserLoginRequest：只接收 userAccount / userPassword */
  type LoginParams = {
    userAccount?: string;
    userPassword?: string;
  };

  type RegisterParams = {
    userAccount: string;
    userPassword: string;
    checkPassword: string;
  };

  type ErrorResponse = {
    /** 业务约定的错误码 */
    errorCode: string;
    /** 业务上的错误信息 */
    errorMessage?: string;
    /** 业务上的请求是否成功 */
    success?: boolean;
  };

  type NoticeIconList = {
    data?: NoticeIconItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type NoticeIconItemType = 'notification' | 'message' | 'event';

  type NoticeIconItem = {
    id?: string;
    extra?: string;
    key?: string;
    read?: boolean;
    avatar?: string;
    title?: string;
    status?: string;
    datetime?: string;
    description?: string;
    type?: NoticeIconItemType;
  };
}
