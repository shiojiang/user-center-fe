import { Alert } from 'antd';
import { useSyncExternalStore } from 'react';
import { getOnlineStatus, subscribeOnlineStatus } from '@/utils/onlineStatus';

const OfflineBanner: React.FC = () => {
  const isOnline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOnlineStatus,
    () => true,
  );

  if (isOnline) return null;

  return (
    <Alert
      type="warning"
      showIcon
      closable={false}
      style={{
        position: 'fixed',
        top: 8,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 200,
        maxWidth: 480,
      }}
      title={'当前处于离线状态，部分功能可能不可用'}
    />
  );
};

export default OfflineBanner;
