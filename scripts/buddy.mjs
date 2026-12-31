import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const { values, positionals } = parseArgs({
  options: { check: { type: 'boolean' }, edit: { type: 'boolean' }, model: { type: 'string' } },
  allowPositionals: true,
});
function stop(message) {
  console.error(message);
  process.exit(1);
}
if (values.check ? (positionals.length || values.edit || values.model) : (positionals.length !== 1 || !positionals[0].trim())) {
  stop('用法：npm run buddy -- --check 或 npm run buddy -- [--edit] [--model ID] "任务"');
}
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const branch = git('branch', '--show-current');
const dirty = Boolean(git('status', '--porcelain'));
if (values.edit && (!branch || dirty)) stop('编辑已取消：请先完成当前分支的交接，确保工作区干净。');

const rules = readFileSync('AGENTS.md', 'utf8');
const settings = JSON.parse(readFileSync('.codebuddy/settings.json', 'utf8'));
if (!rules.trim() || !settings.permissions?.deny?.length) stop('缺少项目规则或权限配置。');
// The macOS desktop bundle ships the lite module without the standalone CLI entry point.
const bundled = '/Applications/WorkBuddy.app/Contents/Resources/app.asar.unpacked/cli/dist/codebuddy-lite-wb.mjs';
const [command, ...prefix] = existsSync(bundled) ? [process.execPath, bundled] : ['codebuddy'];
const help = spawnSync(command, [...prefix, '--help'], { encoding: 'utf8', timeout: 15000 });
const required = ['--print', '--tools', '--allowedTools', '--permission-mode', '--strict-mcp-config', '--append-system-prompt', '--settings', '--model'];
if (help.status !== 0 || !required.every(flag => help.stdout.includes(flag))) {
  stop('找不到兼容的 CodeBuddy CLI。请在 WorkBuddy 桌面端选择本仓库作为工作目录。');
}
console.log(`CodeBuddy: ${prefix[0] || command} | ${branch || 'detached'} | ${dirty ? '仅可审阅' : '工作区干净'}`);
if (values.check) process.exit(0);

const mode = values.edit ? '只修改本次指定的 src 文件。' : '仅读取和分析，不修改文件。';
const args = [
  ...prefix, '--print', '--permission-mode', 'dontAsk', '--strict-mcp-config',
  '--settings', JSON.stringify(settings),
  '--tools', values.edit ? 'Read,Glob,Grep,Edit' : 'Read,Glob,Grep',
  '--allowedTools', 'Read(./src/**)', 'Read(./README.md)', 'Read(./AGENTS.md)', ...(values.edit ? ['Edit(./src/**)'] : []),
  '--append-system-prompt', `${rules}\n当前分支：${branch || 'detached'}。已检查工作区。${mode} 禁止提交或发布。由调用方执行构建与验证。`,
  ...(values.model ? ['--model', values.model] : []),
];
const result = spawnSync(command, args, { input: positionals[0], stdio: ['pipe', 'inherit', 'inherit'] });
if (result.error) stop(result.error.message);
process.exitCode = result.status ?? 1;
