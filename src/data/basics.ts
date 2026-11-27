import type { Section } from './types'

export const basics: Section[] = [
  {
    id: 'what',
    title: 'What is Linux?',
    blocks: [
      {
        kind: 'text',
        body: 'Strictly speaking, **Linux is a kernel**: the core program that talks to the hardware. Add tools, a shell and a package manager on top, and you get a **distribution** (distro) like Ubuntu, Debian, Amazon Linux or RHEL.',
      },
      {
        kind: 'table',
        head: ['Think of a car', 'In Linux'],
        rows: [
          ['The engine', '**Kernel**: runs everything, you never touch it directly'],
          ['The dashboard and steering wheel', '**Shell**: where you type commands'],
          ['The full car model (Toyota, BMW)', '**Distro**: Ubuntu, Amazon Linux, RHEL'],
        ],
      },
      {
        kind: 'tip',
        title: 'Why DevOps engineers care',
        body: 'EC2 instances, Jenkins agents, Docker and Podman containers, Kubernetes nodes: almost all of them run Linux. When something breaks, you will be inside a Linux terminal.',
      },
    ],
  },
  {
    id: 'layers',
    title: 'The layers: from your keyboard to the hardware',
    blocks: [
      { kind: 'diagram', id: 'kernel-layers', caption: 'Every command travels down these layers' },
      { kind: 'text', body: 'Programs never touch the hardware. They ask the kernel through **system calls**. The kernel has four main jobs:' },
      {
        kind: 'table',
        head: ['Kernel job', 'What it means', 'You will use'],
        rows: [
          ['Processes', 'starts, stops and schedules programs', '`ps`, `top`, `kill`'],
          ['Memory', 'gives RAM to each program', '`free -h`'],
          ['Files', 'reads and writes disks', '`ls`, `df -h`, `du -sh`'],
          ['Devices and network', 'disks, network cards, ports', '`ss -tulnp`'],
        ],
      },
    ],
  },
  {
    id: 'shell',
    title: 'Terminal, shell and the prompt',
    blocks: [
      {
        kind: 'text',
        body: 'The **terminal** is just the window. The **shell** (usually `bash`) is the program inside it that reads what you type and runs it. The prompt tells you who and where you are:',
      },
      {
        kind: 'table',
        head: ['Prompt', 'Meaning'],
        rows: [
          ['`ubuntu@web-01:~$`', 'user `ubuntu`, server `web-01`, in the home folder `~`, `$` = normal user'],
          ['`root@web-01:/var/log#`', 'user `root`, in `/var/log`, `#` = **superuser**. Be careful'],
        ],
      },
      { kind: 'diagram', id: 'command-anatomy', caption: 'Every command has the same shape' },
      {
        kind: 'text',
        body: 'Flags change **how** a command works. Short flags can be joined: `ls -l -t -r` is the same as `ls -ltr`. Learn what each letter means and you can build any command yourself.',
      },
    ],
  },
  {
    id: 'files',
    title: 'Everything is a file',
    blocks: [
      {
        kind: 'text',
        body: 'In Linux, configs, logs, disks and even live CPU info show up as **files**. That is great news: if you can find and read a file, you can understand almost anything on the server.',
      },
      {
        kind: 'code',
        title: 'try it',
        lines: [
          { cmd: 'cat /etc/hostname', note: 'a config: the server name' },
          { cmd: 'tail -n 3 /var/log/syslog', note: 'a log: what just happened' },
          { cmd: 'head -n 5 /proc/cpuinfo', note: 'not a real file: live CPU info from the kernel' },
        ],
      },
      { kind: 'diagram', id: 'fs-tree', caption: 'One tree, starting at /' },
    ],
  },
  {
    id: 'root',
    title: 'Users, root and sudo',
    blocks: [
      {
        kind: 'text',
        body: '**root** is the superuser: it can read, change or delete anything. Normal users borrow that power one command at a time with `sudo`.',
      },
      {
        kind: 'code',
        lines: [
          { cmd: 'whoami', note: 'which user am I?' },
          { cmd: 'sudo systemctl restart nginx', note: 'run ONE command as root' },
          { cmd: 'sudo -i', note: 'become root (exit to leave)' },
        ],
      },
      {
        kind: 'warn',
        body: 'As root there is no undo and no recycle bin. Read the command twice before you press Enter.',
      },
    ],
  },
  {
    id: 'loop',
    title: 'The DevOps troubleshooting loop',
    blocks: [
      { kind: 'text', body: 'Every lab in this course feeds one simple loop. Keep it in your head:' },
      {
        kind: 'steps',
        items: [
          '**Check health**: is CPU, memory or disk the problem? (`uptime`, `free -h`, `df -h`)',
          '**Read the logs**: find out WHY (`tail -f`, `grep -i error`, `journalctl -u`)',
          '**Find the config**: WHERE to fix it (`/etc`, `find`)',
          '**Fix it**: edit, fix permissions or stop a bad process (`vim`, `chmod`, `kill`)',
          '**Restart and verify**: `systemctl restart`, then check the logs again',
        ],
      },
    ],
  },
]
