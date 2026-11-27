import type { Lab } from '../types'

const lab5: Lab = {
  id: 5,
  slug: 'troubleshooting',
  title: 'Troubleshooting a Server',
  tagline: 'Check CPU, memory and disk fast, find a heavy process, and stop it the right way.',
  minutes: 30,
  keyCommands: ['uptime', 'free -h', 'df -h', 'du -sh', 'ps aux', 'kill', 'kill -9', 'ss -tulnp'],
  goals: [
    'Check if a server is healthy in under one minute',
    'Find what fills the disk',
    'Stop a process gently, and by force only when needed',
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'When a server is slow or broken, do not guess. Check **CPU, memory, disk** and **processes**, in this order. Four commands tell you most of the story.',
      },
      { kind: 'diagram', id: 'health-check', caption: 'The 60 second health check' },
    ],
  },
  sections: [
    {
      id: 'health',
      title: 'Is the server healthy?',
      blocks: [
        {
          kind: 'output',
          command: 'uptime',
          body: ' 10:21:07 up 3 days,  4:12,  2 users,  load average: 0.52, 0.48, 0.40',
        },
        {
          kind: 'text',
          body: '**Load average** = busy-ness over the last 1, 5 and 15 minutes. Compare it with the number of CPU cores. Load 4.0 on a 2-core machine = **overloaded**.',
        },
        {
          kind: 'output',
          command: 'nproc',
          body: '2',
        },
        {
          kind: 'output',
          command: 'free -h',
          body: '               total        used        free      shared  buff/cache   available\nMem:           3.8Gi       1.1Gi       1.9Gi        12Mi       0.8Gi       2.5Gi\nSwap:             0B          0B          0B',
        },
        {
          kind: 'text',
          body: 'Look at the **available** column, not "free". Low available memory = trouble.',
        },
        {
          kind: 'output',
          command: 'df -h',
          body: 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        29G   27G  1.2G  96% /\ntmpfs           1.9G     0  1.9G   0% /dev/shm\n/dev/sdb1        50G   10G   37G  22% /mnt/data',
        },
        {
          kind: 'flags',
          command: 'df / du / free',
          flags: [
            { flag: '-h', meaning: 'human-readable sizes: K, M, G' },
            { flag: 'du -s', meaning: 'summary: one total, not every subfolder' },
            { flag: 'sort -h', meaning: 'sort human sizes correctly (10K < 2M < 1G)' },
          ],
        },
        {
          kind: 'warn',
          title: 'Use% near 100 is a problem',
          body: 'A full disk breaks logs, databases and deploys. Fix it fast.',
        },
      ],
    },
    {
      id: 'disk',
      title: 'Disk full playbook',
      blocks: [
        {
          kind: 'steps',
          items: [
            '`df -h` : which disk is full? (look at Use%)',
            '`du -sh /var/* | sort -h` : which folder is biggest?',
            '`du -sh /var/log/* | sort -h` : go deeper, one level at a time',
            'Delete or archive what you do not need (old logs, temp files)',
            '`df -h` again to confirm the space is back',
          ],
        },
        {
          kind: 'output',
          command: 'du -sh /var/log/* | sort -h | tail -n 3',
          body: '1.2M\t/var/log/auth.log\n86M\t/var/log/syslog\n4.3G\t/var/log/nginx',
        },
        {
          kind: 'text',
          body: '`sort -h` puts the biggest last. `tail -n 3` keeps only the 3 biggest. Here the culprit is `/var/log/nginx`.',
        },
      ],
    },
    {
      id: 'processes',
      title: 'Find processes',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'top', note: 'live view. P = sort by CPU, M = sort by memory, q = quit' },
            { cmd: 'ps aux', note: 'all processes. a = all users, u = user format, x = include no-terminal ones' },
            { cmd: 'ps aux | grep nginx', note: 'find one process by name' },
            { cmd: 'ps aux --sort=-%mem | head -n 5', note: 'top 5 memory users (- = biggest first)' },
            { cmd: 'pgrep -a sleep', note: 'find PIDs by name. -a = show the full command' },
          ],
        },
        {
          kind: 'output',
          command: 'ps aux | grep nginx',
          body: 'root       812  0.0  0.3  55212  3340 ?  Ss  Nov24  0:00 nginx: master process /usr/sbin/nginx\nwww-data   813  0.1  0.5  55904  5120 ?  S   Nov24  0:42 nginx: worker process\nroot      4388  0.0  0.0   6432   720 pts/0  S+ 10:25  0:00 grep --color=auto nginx',
        },
        {
          kind: 'text',
          body: 'The second column is the **PID** (process ID). You need it to stop a process. The last line is just your own `grep`.',
        },
      ],
    },
    {
      id: 'kill',
      title: 'Stop a process',
      blocks: [
        { kind: 'diagram', id: 'process-signals', caption: 'kill sends a signal. SIGTERM asks, SIGKILL forces' },
        {
          kind: 'code',
          title: 'Practise safely',
          lines: [
            { cmd: 'sleep 1000 &', note: '& = run in the background. Prints the job and PID' },
            { cmd: 'jobs', note: 'background jobs of this shell' },
            { cmd: 'pgrep sleep', note: 'show the PID' },
            { cmd: 'kill 4321', note: 'SIGTERM (15): "please stop". The app can clean up' },
            { cmd: 'kill -9 4321', note: 'SIGKILL (9): forced, instant. Last resort' },
            { cmd: 'pkill sleep', note: 'kill by name instead of PID' },
          ],
        },
        {
          kind: 'output',
          command: 'sleep 1000 &',
          body: '[1] 4321',
        },
        {
          kind: 'output',
          command: 'kill 4321',
          body: '[1]+  Terminated              sleep 1000',
        },
        {
          kind: 'warn',
          title: 'Always try plain kill first',
          body: '`kill -9` gives the app **no chance** to save data or close connections. It can leave broken files or locks. Use it only if plain `kill` does not work.',
        },
      ],
    },
    {
      id: 'services',
      title: 'Services, logs and ports',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'systemctl status cron', note: 'is the service running?' },
            { cmd: 'systemctl restart cron', note: 'restart it (also: start, stop, enable)' },
            { cmd: 'journalctl -u cron -n 20', note: '-u = service, -n 20 = last 20 lines' },
            { cmd: 'journalctl -f', note: '-f = follow all system logs live' },
            { cmd: 'ss -tulnp', note: 't=TCP u=UDP l=listening n=numbers p=process' },
            { cmd: 'ss -tulnp | grep :22', note: 'who uses port 22?' },
          ],
        },
        {
          kind: 'output',
          command: 'ss -tulnp',
          body: 'Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process\ntcp   LISTEN 0      128          0.0.0.0:22         0.0.0.0:*     users:(("sshd",pid=701,fd=3))\ntcp   LISTEN 0      511          0.0.0.0:80         0.0.0.0:*     users:(("nginx",pid=812,fd=6))\nudp   UNCONN 0      0       127.0.0.53%lo:53         0.0.0.0:*     users:(("systemd-resolve",pid=402,fd=13))',
        },
        {
          kind: 'tip',
          body: 'Service will not start? Often another process already uses its port. `ss -tulnp | grep :80` shows who.',
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'command',
      q: 'Show the **load average** and uptime of the machine.',
      accept: ['uptime'],
      hint: 'One short word.',
    },
    {
      type: 'command',
      q: 'Show memory usage in human-readable units.',
      accept: ['free -h'],
      hint: 'The command is `free`. Which flag gives K, M, G?',
      why: 'Look at the `available` column.',
    },
    {
      type: 'command',
      q: 'Show disk space of all filesystems in human-readable units.',
      accept: ['df -h'],
      hint: 'd, f, then the human flag.',
    },
    {
      type: 'command',
      q: 'Find the 3 biggest items inside `/var/log`. Use `du`, `sort` and `tail`.',
      accept: [
        'du -sh /var/log/* | sort -h | tail -n 3',
        'du -sh /var/log/* | sort -h | tail -3',
        'du -sh /var/log/* | sort -h | tail -n3',
      ],
      hint: 'Three commands joined with pipes. Biggest items come last after sorting.',
      why: '`du -sh` = size per item, `sort -h` = sort sizes, `tail -n 3` = last 3.',
    },
    {
      type: 'command',
      q: 'A background `sleep` has PID `4321`. Stop it **gently**.',
      accept: ['kill 4321', 'kill -15 4321', 'kill -TERM 4321', 'kill -SIGTERM 4321', 'kill -s TERM 4321'],
      hint: 'No signal flag needed.',
      why: 'Plain `kill` sends SIGTERM (15), so the app can clean up.',
    },
    {
      type: 'command',
      q: 'Process `4321` ignores a normal kill. **Force-kill** it.',
      accept: ['kill -9 4321', 'kill -KILL 4321', 'kill -SIGKILL 4321', 'kill -s KILL 4321'],
      hint: 'Signal number 9.',
    },
    {
      type: 'command',
      q: 'Show which process listens on port 22. Use `ss -tulnp` and `grep`.',
      accept: ['ss -tulnp | grep :22', 'ss -tulnp | grep 22'],
      hint: 'Pipe the ss output into grep.',
    },
    {
      type: 'mcq',
      q: '`uptime` shows `load average: 4.10, 3.90, 3.50` and `nproc` shows `2`. What does it mean?',
      options: [
        'The machine is overloaded',
        'The machine is idle',
        'The disk is full',
        'Memory is low',
      ],
      answer: 0,
      why: 'Load is about twice the number of cores, so processes are waiting for CPU.',
    },
    {
      type: 'mcq',
      q: 'Why try plain `kill` before `kill -9`?',
      options: [
        'It is faster',
        'It lets the app save data and close connections',
        'kill -9 needs a password',
        'Plain kill also frees disk space',
      ],
      answer: 1,
      why: 'SIGTERM asks the app to stop. SIGKILL cannot be caught, so the app cannot clean up.',
    },
  ],
}

export default lab5
