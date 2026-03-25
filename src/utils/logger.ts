export const logs: string[] = [];
const runTimeToken = new Date().getTime();

/**
 * 满足全局要求：不使用 print(console.log)，并将日志落盘为根据运行时间生成的独立文件
 */
export const Logger = {
  info: (event: string, details?: any) => {
    const logEntry = `[${new Date().toISOString()}] [INFO] ${event} | ${JSON.stringify(details || {})}`;
    logs.push(logEntry);
  },
  error: (event: string, details?: any) => {
    const logEntry = `[${new Date().toISOString()}] [ERROR] ${event} | ${JSON.stringify(details || {})}`;
    logs.push(logEntry);
  },
  /**
   * 浏览器环境下，通过 Blob 导出单一运行时的日志文件。
   */
  exportLogFile: () => {
    if (typeof window === 'undefined') return;
    const blob = new Blob([logs.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `app_log_runtime_${runTimeToken}.log`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};
