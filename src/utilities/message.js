import { message } from 'antd';

export const showMessage = (status, customMessage = '') => {
    switch (status) {
      case 'success':
        message.success(customMessage || 'Operation successful!');
        break;
      case 'error':
        message.error(customMessage || 'Something went wrong!');
        break;
      case 'info':
        message.info(customMessage || 'Here is some information.');
        break;
      case 'warning':
        message.warning(customMessage || 'This is a warning.');
        break;
      case 'loading':
        message.loading(customMessage || 'Action in progress...');
        break;
      default:
        message.info(customMessage || 'Unknown status.');
    }
  };