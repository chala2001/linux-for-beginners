import type { Lab } from '../types'

const lab1: Lab = {
  id: 1,
  slug: 'filesystem-and-logs',
  title: 'The Filesystem Map & Reading Logs',
  tagline: 'Know where configs and logs live, move around fast, and read logs like a pro.',
  minutes: 25,
  keyCommands: ['pwd', 'cd', 'ls -ltrh', 'cat', 'head -n', 'tail -f', 'less', 'man'],
  goals: [
    'Find any config in /etc and any log in /var/log',
    'Move around with cd and list files the smart way',
    'Read the newest log lines and watch them live',
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'Linux has **one big tree** of folders, starting at `/` (root). There is no C: or D: drive. Every disk, USB and even live system info is a folder somewhere in this tree.',
      },
      { kind: 'diagram', id: 'fs-tree', caption: 'The folders a DevOps engineer visits every day' },
      {
        kind: 'text',
        body: 'Two folders matter most when something breaks: `/var/log` tells you **why** it broke, and `/etc` is **where** you fix it.',
      },
    ],
  },
  sections: [
    {
      id: 'folders',
      title: 'The folders you must know',
      blocks: [
        {
          kind: 'table',
          head: ['Folder', 'What lives there', 'Example'],
          rows: [
            ['`/etc`', '**Config files**', '`/etc/hosts`, `/etc/nginx/nginx.conf`'],
            ['`/var/log`', '**Logs**, your first stop', '`syslog`, `auth.log`, `nginx/error.log`'],
            ['`/var/lib`', 'App data', '`/var/lib/mysql`, `/var/lib/containers`'],
            ['`/tmp`', 'Temp files, wiped on reboot', 'safe place to practise'],
            ['`/home/<user>`', 'Users\' files (`~` = yours)', '`/home/ubuntu`'],
            ['`/root`', 'Root user\'s home', ''],
            ['`/mnt`, `/media`', '**Mount points** for extra disks', 'an EBS volume at `/mnt/data`'],
            ['`/opt`', 'Third-party apps', '`/opt/jenkins`'],
            ['`/proc`', 'Live kernel info (not real files)', '`/proc/cpuinfo`, `/proc/meminfo`'],
            ['`/usr/bin`', 'Where commands live', '`which ls` → `/usr/bin/ls`'],
          ],
        },
      ],
    },
    {
      id: 'navigate',
      title: 'Move around and list files',
      blocks: [
        {
          kind: 'code',
          title: 'Navigation',
          lines: [
            { cmd: 'pwd', note: 'print working directory: where am I?' },
            { cmd: 'cd /var/log', note: 'change directory' },
            { cmd: 'cd ~', note: 'go to your home folder' },
            { cmd: 'cd -', note: 'jump back to the previous folder' },
            { cmd: 'cd ..', note: 'go up one level' },
          ],
        },
        {
          kind: 'flags',
          command: 'ls',
          flags: [
            { flag: '-l', meaning: 'long format: permissions, owner, size, date' },
            { flag: '-a', meaning: 'all, including hidden files (start with .)' },
            { flag: '-h', meaning: 'human sizes: 4.0K, 12M (use with -l)' },
            { flag: '-t', meaning: 'sort by time, newest first' },
            { flag: '-r', meaning: 'reverse the order' },
            { flag: '-S', meaning: 'sort by size, largest first' },
          ],
        },
        {
          kind: 'text',
          body: 'Combine flags into one: `ls -ltrh` = long + by time + reversed + human sizes. The **newest file ends up at the bottom**, right above your cursor. Perfect for logs.',
        },
        {
          kind: 'output',
          command: 'ls -ltrh /var/log',
          body: '-rw-r----- 1 syslog adm  12K Nov 27 09:58 auth.log\n-rw-r--r-- 1 root   root 48K Nov 27 10:01 dpkg.log\n-rw-r----- 1 syslog adm  86K Nov 27 10:04 syslog',
        },
        { kind: 'diagram', id: 'ls-columns', caption: 'How to read one line of ls -l' },
      ],
    },
    {
      id: 'read',
      title: 'Read files and logs',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'cat /etc/os-release', note: 'print the whole file (fine for small files)' },
            { cmd: 'head -n 20 file', note: '-n = number of lines: first 20' },
            { cmd: 'tail -n 20 file', note: 'last 20 lines = the newest log entries' },
            { cmd: 'tail -f file', note: '-f = follow: new lines appear live. Ctrl+C to stop' },
            { cmd: 'less file', note: 'scroll. Space = next page, /word = search, q = quit' },
          ],
        },
        {
          kind: 'output',
          command: 'cat /etc/os-release',
          body: 'PRETTY_NAME="Ubuntu 24.04.1 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"\nVERSION="24.04.1 LTS (Noble Numbat)"',
        },
        {
          kind: 'tip',
          title: 'Your #1 troubleshooting command',
          body: 'Run `tail -f` on the app log, then trigger the problem in another tab. You watch the error appear the moment it happens.',
        },
        {
          kind: 'warn',
          body: 'Never `cat` a huge log file. It can be gigabytes and floods your terminal. Use `tail -n` or `less`.',
        },
      ],
    },
    {
      id: 'help',
      title: 'Find any flag yourself',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'ls --help', note: 'quick list of all flags' },
            { cmd: 'man ls', note: 'full manual. Type /-S then Enter to search, n = next, q = quit' },
          ],
        },
        {
          kind: 'tip',
          body: 'The same letter can mean different things. `-h` means human-readable in `ls`, `df` and `du`, but not in `grep`. When unsure, check `--help`.',
        },
      ],
    },
    {
      id: 'rule',
      title: 'The troubleshooting rule',
      blocks: [
        { kind: 'text', body: '**Logs tell you WHY. Config is WHERE you fix it.** Example: nginx won\'t start.' },
        {
          kind: 'code',
          lines: [
            { cmd: 'systemctl status nginx', note: 'is it running? shows the last error lines' },
            { cmd: 'tail -n 50 /var/log/nginx/error.log', note: 'the actual error' },
            { cmd: 'journalctl -u nginx -n 50', note: '-u = unit (service), -n = last 50 lines' },
            { cmd: 'nginx -t', note: '-t = test the config syntax' },
            { cmd: 'vim /etc/nginx/nginx.conf', note: 'fix the config' },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'command',
      q: 'You are in `/var/log`. List the files with readable sizes, newest at the **bottom**.',
      accept: ['ls -ltrh', 'ls -lrth'],
      hint: 'Four flags: long, time, reverse, human.',
      why: '`-t` sorts newest first, `-r` flips it so the newest is last.',
    },
    {
      type: 'command',
      q: 'Show the last 5 lines of `/var/log/dpkg.log`.',
      accept: ['tail -n 5 /var/log/dpkg.log'],
      hint: 'The command that reads the end of a file.',
    },
    {
      type: 'command',
      q: 'Find out which Linux version this machine runs.',
      accept: ['cat /etc/os-release', 'lsb_release -a', 'cat /etc/*release', 'hostnamectl'],
    },
    {
      type: 'command',
      q: 'Watch `/var/log/syslog` live as new lines arrive.',
      accept: ['tail -f /var/log/syslog'],
    },
    {
      type: 'text',
      q: 'nginx won\'t start. Which folder do you check **first**? (full path)',
      accept: ['/var/log/nginx', '/var/log'],
      placeholder: '/...',
      why: 'Logs first: they tell you why. Then fix the config in `/etc/nginx`.',
    },
    {
      type: 'mcq',
      q: 'Where do config files live?',
      options: ['/var/log', '/etc', '/opt', '/proc'],
      answer: 1,
      why: '`/etc` holds system and service configs like `/etc/hosts` and `/etc/nginx/nginx.conf`.',
    },
    {
      type: 'mcq',
      q: 'In `ls -l` output, a line starts with `d`. What is it?',
      options: ['A deleted file', 'A directory', 'A device', 'A daemon'],
      answer: 1,
      why: 'First character = type: `-` file, `d` directory, `l` link.',
    },
  ],
}

export default lab1
