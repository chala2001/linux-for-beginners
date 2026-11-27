import type { Lab } from '../types'

const lab3: Lab = {
  id: 3,
  slug: 'grep-and-find',
  title: 'Searching: grep & find',
  tagline: 'Find the one error line in a huge log, or the one file on a whole server.',
  minutes: 25,
  keyCommands: ['grep -i', 'grep -n', 'grep -v', 'grep -c', 'grep -r', 'grep -l', '|', 'find -name', 'find -iname', 'find -mtime'],
  goals: [
    'Search inside files with grep and its main flags',
    'Chain commands together with a pipe',
    'Find files by name, type, age and size with find',
  ],
  setup: [
    { cmd: 'mkdir -p /tmp/lab/logs && cd /tmp/lab/logs', note: 'make a practice folder and go in' },
    {
      cmd: 'printf "INFO app started\\nERROR db timeout\\nWARN slow query\\nerror disk full\\nINFO request ok\\n" > app.log',
      note: 'create a 5-line log file. \\n = new line',
    },
    { cmd: 'cp app.log app2.log', note: 'a second copy, for searching many files' },
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'Logs are huge. You never read them all. You **search**. Two tools do almost everything: `grep` and `find`.',
      },
      { kind: 'diagram', id: 'grep-vs-find', caption: 'grep looks inside files. find looks for file names.' },
      {
        kind: 'text',
        body: 'Remember: **grep = inside files. find = file names.**',
      },
    ],
  },
  sections: [
    {
      id: 'grep',
      title: 'grep: search inside files',
      blocks: [
        {
          kind: 'text',
          body: 'We use this file: `app.log` (5 lines).',
        },
        {
          kind: 'output',
          command: 'cat app.log',
          body: 'INFO app started\nERROR db timeout\nWARN slow query\nerror disk full\nINFO request ok',
        },
        {
          kind: 'code',
          lines: [{ cmd: 'grep "ERROR" app.log', note: 'lines that contain ERROR. Case-sensitive' }],
        },
        {
          kind: 'output',
          command: 'grep "ERROR" app.log',
          body: 'ERROR db timeout',
        },
        {
          kind: 'flags',
          command: 'grep',
          flags: [
            { flag: '-i', meaning: 'ignore case: ERROR and error' },
            { flag: '-n', meaning: 'show line numbers' },
            { flag: '-v', meaning: 'invert: lines that do NOT match' },
            { flag: '-c', meaning: 'count matching lines' },
            { flag: '-w', meaning: 'whole word only' },
            { flag: '-r', meaning: 'recursive: search all files in a folder' },
            { flag: '-l', meaning: 'list only the file names' },
            { flag: '-A 2', meaning: 'also show 2 lines After the match' },
            { flag: '-B 2', meaning: 'also show 2 lines Before the match' },
            { flag: '-C 2', meaning: 'Context: 2 lines before and after' },
            { flag: '-E', meaning: 'extended regex, for example "ERROR|WARN" (or)' },
          ],
        },
      ],
    },
    {
      id: 'grep-examples',
      title: 'grep in action',
      blocks: [
        {
          kind: 'code',
          lines: [{ cmd: 'grep -i "error" app.log', note: '-i = ignore case' }],
        },
        { kind: 'output', body: 'ERROR db timeout\nerror disk full' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -n -i "error" app.log', note: '-n = line numbers. Same as -in' }],
        },
        { kind: 'output', body: '2:ERROR db timeout\n4:error disk full' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -v "INFO" app.log', note: '-v = everything except INFO' }],
        },
        { kind: 'output', body: 'ERROR db timeout\nWARN slow query\nerror disk full' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -c -i "error" app.log', note: '-c = just the count' }],
        },
        { kind: 'output', body: '2' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -w "ok" app.log', note: '-w = the whole word "ok" only' }],
        },
        { kind: 'output', body: 'INFO request ok' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -A 2 "ERROR" app.log', note: '-A 2 = the match plus 2 lines after' }],
        },
        { kind: 'output', body: 'ERROR db timeout\nWARN slow query\nerror disk full' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -B 1 "ERROR" app.log', note: '-B 1 = the match plus 1 line before' }],
        },
        { kind: 'output', body: 'INFO app started\nERROR db timeout' },
        {
          kind: 'code',
          lines: [{ cmd: 'grep -E "ERROR|WARN" app.log', note: '-E lets you use | as "or"' }],
        },
        { kind: 'output', body: 'ERROR db timeout\nWARN slow query' },
        {
          kind: 'tip',
          title: 'Combine flags',
          body: '`grep -in` is the same as `grep -i -n`. Order of flags does not matter.',
        },
      ],
    },
    {
      id: 'grep-folders',
      title: 'Search a whole folder',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'grep -r -i "error" /tmp/lab', note: '-r = go into every file under /tmp/lab' },
            { cmd: 'grep -l -r "ERROR" /tmp/lab', note: '-l = only file names, not the lines' },
          ],
        },
        {
          kind: 'output',
          command: 'grep -r -i "error" /tmp/lab',
          body: '/tmp/lab/logs/app.log:ERROR db timeout\n/tmp/lab/logs/app.log:error disk full\n/tmp/lab/logs/app2.log:ERROR db timeout\n/tmp/lab/logs/app2.log:error disk full',
        },
        {
          kind: 'output',
          command: 'grep -l -r "ERROR" /tmp/lab',
          body: '/tmp/lab/logs/app.log\n/tmp/lab/logs/app2.log',
        },
        {
          kind: 'tip',
          body: 'With `-r`, grep writes the file name before each line. Use `-l` when you only need to know **which files**.',
        },
      ],
    },
    {
      id: 'pipes',
      title: 'Pipes: output of one command into the next',
      blocks: [
        { kind: 'diagram', id: 'pipe-flow', caption: 'The pipe | connects commands like a real pipe' },
        {
          kind: 'code',
          lines: [
            { cmd: 'cat /etc/os-release | grep -i version', note: 'read the file, keep only the version lines' },
            { cmd: 'ls -l /var/log | grep "syslog"', note: 'long list, keep lines with syslog' },
            { cmd: 'grep -i error app.log | wc -l', note: 'wc -l = count lines' },
            { cmd: 'tail -n 100 /var/log/syslog | grep -i fail', note: 'last 100 lines, then only the failures' },
          ],
        },
        {
          kind: 'output',
          command: 'grep -i error app.log | wc -l',
          body: '2',
        },
        {
          kind: 'tip',
          body: 'Read it left to right: **first command makes text, next command filters it.** You can chain many: `a | b | c`.',
        },
      ],
    },
    {
      id: 'find',
      title: 'find: search for files',
      blocks: [
        {
          kind: 'text',
          body: 'Shape of the command: `find WHERE what-to-match`. Start with the folder, then add tests.',
        },
        {
          kind: 'flags',
          command: 'find',
          flags: [
            { flag: '-name "x"', meaning: 'exact file name. Case-sensitive. `*` is a wildcard' },
            { flag: '-iname "x"', meaning: 'same, but ignore case' },
            { flag: '-type f', meaning: 'files only' },
            { flag: '-type d', meaning: 'directories only' },
            { flag: '-mtime -1', meaning: 'modified in the last 1 day (`+1` = older than 1 day)' },
            { flag: '-size +100M', meaning: 'bigger than 100 MB (`-` = smaller)' },
            { flag: '-exec cmd {} \\;', meaning: 'run a command on each result. `{}` = the found file' },
          ],
        },
        {
          kind: 'code',
          lines: [
            { cmd: 'find /tmp/lab -name "app.log"', note: 'exact name, case-sensitive' },
            { cmd: 'find /tmp/lab -iname "APP*.LOG"', note: '-iname ignores case. * = anything' },
            { cmd: 'find /tmp/lab/logs -type d', note: '-type d = folders only' },
          ],
        },
        {
          kind: 'output',
          command: 'find /tmp/lab -name "app.log"',
          body: '/tmp/lab/logs/app.log',
        },
        {
          kind: 'output',
          command: 'find /tmp/lab -iname "APP*.LOG"',
          body: '/tmp/lab/logs/app.log\n/tmp/lab/logs/app2.log',
        },
        {
          kind: 'output',
          command: 'find /tmp/lab/logs -type d',
          body: '/tmp/lab/logs',
        },
        {
          kind: 'code',
          title: 'Real server searches',
          lines: [
            { cmd: 'find /var/log -type f -name "*.log"', note: 'all .log files, files only' },
            { cmd: 'find /var/log -mtime -1', note: 'changed in the last day' },
            { cmd: 'find / -type f -size +100M 2>/dev/null', note: 'big files. 2>/dev/null hides the "Permission denied" errors' },
            { cmd: 'find /tmp/lab -name "*.log" -exec ls -lh {} \\;', note: '-exec = run ls -lh on every result' },
          ],
        },
        {
          kind: 'output',
          command: 'find /tmp/lab -name "*.log" -exec ls -lh {} \\;',
          body: '-rw-r--r-- 1 root root 82 Nov 27 10:12 /tmp/lab/logs/app.log\n-rw-r--r-- 1 root root 82 Nov 27 10:12 /tmp/lab/logs/app2.log',
        },
        {
          kind: 'tip',
          title: 'Find disk hogs',
          body: '`find / -type f -size +100M 2>/dev/null` is a classic when a disk is full. `2>/dev/null` throws away error messages so you only see results.',
        },
        {
          kind: 'warn',
          body: '`find` has **no** `-i` flag. Use `-iname`. And always put quotes around patterns like `"*.log"`, so the shell does not expand the `*` first.',
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'command',
      q: 'You are in `/tmp/lab/logs`. Show every `error` line in `app.log` (any case) **with line numbers**.',
      accept: ['grep -in "error" app.log', 'grep -in error app.log'],
      hint: 'Two flags: ignore case, and line numbers.',
      why: '`-i` matches ERROR and error. `-n` adds the line number.',
    },
    {
      type: 'command',
      q: 'In `app.log`, **count** how many lines do NOT contain `INFO`.',
      accept: ['grep -vc "INFO" app.log', 'grep -vc INFO app.log'],
      hint: 'Invert the match, and count.',
      why: '`-v` inverts, `-c` counts. The answer for our file is 3.',
    },
    {
      type: 'command',
      q: 'Count the error lines (any case) in `app.log` using a **pipe** into `wc -l`.',
      accept: ['grep -i error app.log | wc -l', 'grep -i "error" app.log | wc -l', 'cat app.log | grep -i error | wc -l'],
      hint: 'grep first, then | and the line counter.',
      why: 'The pipe sends the matching lines to `wc -l`, which counts them.',
    },
    {
      type: 'command',
      q: 'Find files under `/tmp/lab` named `app.log`, ignoring case in the name.',
      accept: ['find /tmp/lab -iname "app.log"', 'find /tmp/lab -iname app.log'],
      hint: 'find has no -i. The ignore-case test has a longer name.',
    },
    {
      type: 'command',
      q: 'Find every `.log` **file** under `/var/log` changed in the last day.',
      accept: ['find /var/log -type f -name "*.log" -mtime -1', 'find /var/log -type f -name "*.log" -mtime 0'],
      hint: 'Three tests: type, name, time. Quote the pattern.',
      why: '`-mtime -1` means modified less than 1 day ago.',
    },
    {
      type: 'command',
      q: 'Find files bigger than 50MB anywhere on the machine (start at `/`), hiding permission errors.',
      accept: ['find / -type f -size +50M 2>/dev/null'],
      hint: 'Start at /. Send error output (2) to /dev/null.',
      why: '`2>/dev/null` throws away error messages, so only real results are shown.',
    },
    {
      type: 'command',
      q: 'Search `/etc` for every file that mentions `localhost`. Show **only file names**.',
      accept: ['grep -rl "localhost" /etc', 'grep -rl localhost /etc'],
      hint: 'Recursive, and list only names.',
      why: '`-r` searches all files in the folder. `-l` prints just the file names.',
    },
    {
      type: 'mcq',
      q: 'You need a file called `nginx.conf` but you do not know where it is. Which tool?',
      options: ['`grep`', '`find`', '`cat`', '`tail`'],
      answer: 1,
      why: '`find` looks for file **names**. `grep` looks for text **inside** files.',
    },
    {
      type: 'mcq',
      q: 'What does `grep -v "INFO" app.log` print?',
      options: [
        'Only lines that contain INFO',
        'Lines that do NOT contain INFO',
        'The count of INFO lines',
        'The line numbers of INFO lines',
      ],
      answer: 1,
      why: '`-v` means invert. It keeps everything that does not match.',
    },
  ],
}

export default lab3
