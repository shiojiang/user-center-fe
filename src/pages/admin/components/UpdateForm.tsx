import { ModalForm, ProFormText } from '@ant-design/pro-components';
import { message } from 'antd';
import React from 'react';

type UpdateFormProps = {
  trigger?: React.ReactElement;
  values?: Partial<API.CurrentUser>;
};

// TODO: 待后端提供编辑用户接口后接入（当前仅占位）
const UpdateForm: React.FC<UpdateFormProps> = ({ trigger, values }) => {
  const [messageApi, contextHolder] = message.useMessage();

  return (
    <>
      {contextHolder}
      <ModalForm
        title="编辑用户（待实现）"
        trigger={trigger}
        width="400px"
        initialValues={values}
        onFinish={async () => {
          messageApi.warning('后端暂未提供编辑用户接口');
          return false;
        }}
      >
        <ProFormText name="username" label="用户名" />
        <ProFormText name="userAccount" label="账号" />
      </ModalForm>
    </>
  );
};

export default UpdateForm;
