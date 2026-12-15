import type {
  ActionType,
  ProColumns,
  ProDescriptionsItemProps,
} from '@ant-design/pro-components';
import {
  PageContainer,
  ProDescriptions,
  ProTable,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { Avatar, Button, Drawer, message, Popconfirm } from 'antd';
import React, { useRef, useState } from 'react';
import { deleteUser, searchUsers } from '@/services/ant-design-pro/api';
import CreateForm from './components/CreateForm';
import UpdateForm from './components/UpdateForm';

const UserManage: React.FC = () => {
  const actionRef = useRef<ActionType | null>(null);
  const [showDetail, setShowDetail] = useState<boolean>(false);
  const [currentRow, setCurrentRow] = useState<API.CurrentUser>();
  const [messageApi, contextHolder] = message.useMessage();

  const { mutate: delRun, isPending: deleting } = useMutation({
    mutationFn: deleteUser,
    onSuccess: (success) => {
      if (!success) {
        messageApi.error('删除失败，请重试');
        return;
      }
      messageApi.success('删除成功');
      actionRef.current?.reload();
    },
    onError: (error: any) => {
      messageApi.error(error?.info?.errorMessage ?? '删除失败，请重试');
    },
  });

  const columns: ProColumns<API.CurrentUser>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      search: false,
      width: 80,
    },
    {
      title: '用户名',
      dataIndex: 'username',
      render: (dom, entity) => (
        <Button
          type="link"
          onClick={() => {
            setCurrentRow(entity);
            setShowDetail(true);
          }}
        >
          {dom}
        </Button>
      ),
    },
    {
      title: '账号',
      dataIndex: 'userAccount',
    },
    {
      title: '头像',
      dataIndex: 'avatarUrl',
      search: false,
      render: (_, entity) =>
        entity.avatarUrl ? <Avatar src={entity.avatarUrl} size="small" /> : '-',
    },
    {
      title: '性别',
      dataIndex: 'gender',
      search: false,
      valueEnum: {
        0: { text: '未知' },
        1: { text: '男' },
        2: { text: '女' },
      },
    },
    {
      title: '电话',
      dataIndex: 'phone',
      search: false,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'userStatus',
      search: false,
      valueEnum: {
        0: { text: '正常', status: 'Success' },
      },
    },
    {
      title: '角色',
      dataIndex: 'userRole',
      search: false,
      valueEnum: {
        0: { text: '普通' },
        1: { text: '管理员', status: 'Processing' },
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => [
        <UpdateForm
          key="edit"
          trigger={<Button type="link">编辑</Button>}
          values={record}
        />,
        <Popconfirm
          key="delete"
          title="确认删除该用户？"
          description="删除后无法恢复，请谨慎操作。"
          okText="确认删除"
          okButtonProps={{ danger: true, loading: deleting }}
          cancelText="取消"
          onConfirm={() => {
            if (record.id != null) {
              delRun(record.id);
            }
          }}
        >
          <Button type="link" danger>
            删除
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer>
      {contextHolder}
      <ProTable<API.CurrentUser, API.PageParams & { username?: string }>
        headerTitle="用户管理"
        actionRef={actionRef}
        rowKey="id"
        // TODO: 待实现分页，当前后端 GET /api/user/search 返回全量列表，无分页参数
        pagination={false}
        search={{ labelWidth: 120 }}
        toolBarRender={() => [<CreateForm key="create" />]}
        request={async (params) => {
          // TODO: 待实现分页，后续改为服务端分页
          const users = await searchUsers({ username: params?.username });
          return {
            data: users ?? [],
            total: users?.length ?? 0,
            success: true,
          };
        }}
        columns={columns}
      />

      <Drawer
        size={600}
        open={showDetail}
        onClose={() => {
          setCurrentRow(undefined);
          setShowDetail(false);
        }}
        closable={false}
      >
        {currentRow?.username && (
          <ProDescriptions<API.CurrentUser>
            column={2}
            title={currentRow.username}
            request={async () => ({ data: currentRow || {}, success: true })}
            columns={columns as ProDescriptionsItemProps<API.CurrentUser>[]}
          />
        )}
      </Drawer>
    </PageContainer>
  );
};

export default UserManage;
