import { Logger } from '../utils/logger';

/**
 * 模拟的交卷提交接口
 */
export const submitExam = async (data: any): Promise<boolean> => {
  // 根据全局规则：使用自定义日志落盘机制，绝对不使用 console.log 或 print 打印核心业务流向
  Logger.info('模拟提交动作执行成功 (Mock API called)', data);
  
  return new Promise((resolve) => {
    // 模拟 800ms 的网络延迟
    setTimeout(() => {
      resolve(true);
    }, 800);
  });
};
