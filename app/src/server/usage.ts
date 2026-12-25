import { readFileSync } from 'node:fs';
import { networkBytes } from './host.ts';

function total(text: string, counter: RegExp) {
  return [...text.matchAll(counter)].reduce((sum, match) => sum + Number(match[1]), 0);
}

export function readUsage(pid: number, proc = '/proc') {
  const read = (file: string) => readFileSync(`${proc}/${pid}/${file}`, 'utf8');
  const cgroup = (file: string) => read(`root/sys/fs/cgroup/${file}`);
  const [quota, period] = cgroup('cpu.max').split(' ').map(Number);
  const io = cgroup('io.stat');
  return {
    cpu: total(cgroup('cpu.stat'), /^usage_usec (\d+)/gm),
    cpuLimit: quota / period || null,
    memory: Math.max(0, Number(cgroup('memory.current')) - total(cgroup('memory.stat'), /^inactive_file (\d+)/gm)),
    memoryLimit: Number(cgroup('memory.max')) || null,
    ...networkBytes(read('net/dev')),
    read: total(io, /rbytes=(\d+)/g),
    write: total(io, /wbytes=(\d+)/g),
  };
}
