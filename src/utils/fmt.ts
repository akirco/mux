const formatBytes = (bytes: number) => {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(2)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${bytes} B`;
};

const formatMemory = (bytes: number) => {
  // 假设输入为字节数，但API可能返回KB，根据实际情况调整
  // 如果显示过大（如50MB显示为50GB），说明API返回的是字节而非KB
  // 此时应使用此函数（字节输入）
  // 如果显示过小（如50MB显示为50KB），说明API返回的是KB，应使用formatMemoryKB
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(2)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${bytes} B`;
};

const formatMemoryKB = (kb: number) => {
  // 专为输入为KB的情况设计
  if (kb >= 1048576) return `${(kb / 1048576).toFixed(2)} GB`;
  if (kb >= 1024) return `${(kb / 1024).toFixed(2)} MB`;
  return `${kb} KB`;
};

export { formatBytes, formatMemory, formatMemoryKB };
