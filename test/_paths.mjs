// 测试通用路径：相对本仓库推导，不写死绝对路径。
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function repoFile(...parts) {
  return pathToFileURL(path.join(repoRoot, ...parts)).href;
}
export const homeDir = os.homedir();
export const tmpDir = os.tmpdir();
