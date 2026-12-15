import { PlusOutlined } from '@ant-design/icons';
import { ModalForm, ProFormText } from '@ant-design/pro-components';
import { Button, message } from 'antd';
import type { FC } from 'react';

// TODO: 待后端提供新建用户接口后接入（目前只有用户自助注册 POST /api/user/register）
const CreateForm: FC = () => {
  const [messageApi, contextHolder] = message.useMessage();

  return (
    <>
      {contextHolder}
      <ModalForm
        title="新建用户（待实现）"
        trigger={
          <Button type="primary" icon={<PlusOutlined />}>
            新建
          </Button>
        }
        width="400px"
        onFinish={async () => {
          messageApi.warning('后端暂未提供新建用户接口');
          return false;
        }}
      >
        <ProFormText name="username" label="用户名" />
        <ProFormText name="userAccount" label="账号" />
      </ModalForm>
    </>
  );
};

export default CreateForm;
