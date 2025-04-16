import zhCN from './zh-CN';

// 默认使用中文
const currentLanguage = zhCN;

export function t(key: string, ...args: any[]): string {
  const keys = key.split('.');
  let value: any = currentLanguage;
  
  for (const k of keys) {
    if (value[k] === undefined) {
      console.warn(`翻译键 "${key}" 未找到`);
      return key;
    }
    value = value[k];
  }
  
  // 如果有参数，进行替换
  if (args.length > 0 && typeof value === 'string') {
    return value.replace(/\{(\d+)\}/g, (match, index) => {
      const argIndex = parseInt(index);
      return argIndex < args.length ? String(args[argIndex]) : match;
    });
  }
  
  return value;
}