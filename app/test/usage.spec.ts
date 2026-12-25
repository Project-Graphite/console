import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { measure } from '../src/server/live.ts';
import { readUsage } from '../src/server/usage.ts';

let proc: string;

const files: Record<string, string> = {
  'root/sys/fs/cgroup/cpu.stat': 'usage_usec 300000\nuser_usec 200000\nsystem_usec 100000\n',
  'root/sys/fs/cgroup/cpu.max': '50000 100000\n',
  'root/sys/fs/cgroup/memory.current': '500\n',
  'root/sys/fs/cgroup/memory.stat': 'anon 300\ninactive_file 100\nactive_file 50\n',
  'root/sys/fs/cgroup/memory.max': '1000\n',
  'root/sys/fs/cgroup/io.stat': '8:0 rbytes=10 wbytes=20 rios=1 wios=2 dbytes=0 dios=0\n8:16 rbytes=1 wbytes=2 rios=1 wios=1 dbytes=0 dios=0\n',
  'net/dev': 'Inter-|   Receive\n face |bytes\n    lo:  999 1 0 0 0 0 0 0 999 1 0 0 0 0 0 0\n  eth0:   30 1 0 0 0 0 0 0 40 1 0 0 0 0 0 0\n  eth1:    3 1 0 0 0 0 0 0 4 1 0 0 0 0 0 0\n',
};

function write(name: string, text: string) {
  const file = path.join(proc, '7', name);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}

beforeEach(() => {
  proc = mkdtempSync(path.join(tmpdir(), 'usage-'));
  Object.entries(files).forEach(([name, text]) => write(name, text));
});

afterEach(() => rmSync(proc, { recursive: true }));

describe('readUsage', () => {
  it('reads a container from its cgroup, without the page cache or the loopback traffic', () => {
    expect(readUsage(7, proc)).toEqual({ cpu: 300_000, cpuLimit: 0.5, memory: 400, memoryLimit: 1000, rx: 33, tx: 44, read: 11, write: 22 });
  });

  it('reports no limit for a container without one', () => {
    write('root/sys/fs/cgroup/cpu.max', 'max 100000\n');
    write('root/sys/fs/cgroup/memory.max', 'max\n');
    expect(readUsage(7, proc)).toMatchObject({ cpuLimit: null, memoryLimit: null });
  });

  it('fails when the container has stopped', () => {
    expect(() => readUsage(8, proc)).toThrow();
  });
});

describe('measure', () => {
  it('reports zero CPU before a second sample exists, then the share of one core', () => {
    const entry: Parameters<typeof measure>[0] = { name: 'strata-app-1', project: 'strata' };
    measure(entry, readUsage(7, proc), 1000);
    expect(entry.value).toMatchObject({ project: 'strata', cpu: 0, memory: 400, rx: 0 });
    write('root/sys/fs/cgroup/cpu.stat', 'usage_usec 1100000\n');
    measure(entry, readUsage(7, proc), 3000);
    expect(entry.value).toMatchObject({ cpu: 40, cpuLimit: 0.5, memoryLimit: 1000 });
  });
});
