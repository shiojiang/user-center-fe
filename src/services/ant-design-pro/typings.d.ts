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
  };

  /** TODO: 待后端提供分页接口后使用 */
  type PageParams = {
    current?: number;
    pageSize?: number;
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
}
