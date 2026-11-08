import { Typography } from 'antd';
import React from 'react';

const Footer: React.FC = () => (
  <div style={{ padding: '16px 24px', textAlign: 'center' }}>
    <Typography.Text type="secondary">
      User Center © {new Date().getFullYear()}
    </Typography.Text>
  </div>
);

export default Footer;
