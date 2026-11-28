import type { CodeLine, Question } from './types'

export interface ExamTask {
  lab: number
  think: string
  question: Question
}

export interface ExamPhase {
  id: string
  title: string
  story: string
  tasks: ExamTask[]
}

export const examSetup: CodeLine[] = [
  { cmd: 'mkdir -p /tmp/exam/app/logs /tmp/exam/app/config && cd /tmp/exam', note: 'the broken app lives here' },
  {
    cmd: 'printf "2026-11-28 09:00:01 INFO server started on port 8080\\n2026-11-28 09:05:12 WARN slow response 2300ms\\n2026-11-28 09:07:44 ERROR db connection refused\\n2026-11-28 09:07:45 ERROR db connection refused\\n2026-11-28 09:10:02 INFO health check ok\\n2026-11-28 09:12:30 error disk write failed\\n" > app/logs/app.log',
    note: 'the app log',
  },
  { cmd: 'printf "port=8080\\ndb_host=db.internal\\nenv=dev\\n" > app/config/app.conf', note: 'the app config' },
  { cmd: 'printf \'#!/bin/bash\\necho "app restarted at $(date)"\\n\' > app/restart.sh', note: 'a restart script, no x yet' },
  { cmd: 'fallocate -l 200M app/logs/old-debug.log', note: 'a huge old log eating the disk' },
  { cmd: 'sleep 9999 &', note: 'a stuck process. Note the PID it prints' },
]

export const examPhases: ExamPhase[] = [
  {
    id: 'look',
    title: 'Look around',
    story: 'You SSH into the server. First, get your bearings and look at the logs folder.',
    tasks: [
      {
        lab: 1,
        think: 'Logs live in a logs folder. You want sizes you can read and the newest file last.',
        question: {
          type: 'command',
          q: 'List `/tmp/exam/app/logs` with readable sizes, newest file at the **bottom**.',
          accept: ['ls -ltrh /tmp/exam/app/logs', 'cd /tmp/exam/app/logs && ls -ltrh'],
          hint: 'long, time, reverse, human.',
          why: '`-t` sorts by time, `-r` puts the newest last, `-h` gives sizes like 200M. You already see a 200M file that looks wrong.',
        },
      },
      {
        lab: 1,
        think: 'The newest log lines are at the end of the file. Read only the end, never the whole thing.',
        question: {
          type: 'command',
          q: 'Show only the last **3** lines of `/tmp/exam/app/logs/app.log`.',
          accept: ['tail -n 3 /tmp/exam/app/logs/app.log'],
          hint: 'The command that reads the end.',
          why: '`tail -n 3` shows the 3 newest entries. You see a `disk write failed` error.',
        },
      },
    ],
  },
  {
    id: 'logs',
    title: 'Read the logs',
    story: 'Something is failing. Find out how many errors there are and where they are.',
    tasks: [
      {
        lab: 3,
        think: 'Errors can be written as ERROR or error. Search inside the file, ignore case, and count.',
        question: {
          type: 'command',
          q: 'Count the error lines in `/tmp/exam/app/logs/app.log`, in **any** case.',
          accept: ['grep -ic error /tmp/exam/app/logs/app.log', 'grep -i error /tmp/exam/app/logs/app.log | wc -l'],
          hint: 'grep with two flags: one for case, one for counting.',
          why: '`-i` ignores case, `-c` counts. The answer is **3**: two `db connection refused` and one `disk write failed`.',
        },
      },
      {
        lab: 3,
        think: 'Now see the actual error lines and where they are, so you can read what is around them.',
        question: {
          type: 'command',
          q: 'Show those error lines (any case) **with line numbers**.',
          accept: ['grep -in error /tmp/exam/app/logs/app.log'],
          hint: 'Same as before, swap counting for line numbers.',
          why: '`-n` adds line numbers. Two problems: the database refuses connections and the disk is failing.',
        },
      },
      {
        lab: 3,
        think: 'To fix the db error you need the config. You know the file ends in .conf, not where it is. Search by name.',
        question: {
          type: 'command',
          q: 'Find every file ending in `.conf` under `/tmp/exam`.',
          accept: ['find /tmp/exam -name "*.conf"', 'find /tmp/exam -type f -name "*.conf"', 'find /tmp/exam -iname "*.conf"'],
          hint: 'grep searches inside files. This is about file names.',
          why: '`find` searches names. It returns `/tmp/exam/app/config/app.conf`.',
        },
      },
    ],
  },
  {
    id: 'disk',
    title: 'The disk is filling up',
    story: 'The log said `disk write failed`. Check the disk, then find what is eating it.',
    tasks: [
      {
        lab: 5,
        think: 'Start wide: how full is the main disk? Then go narrow: which folder and which file.',
        question: {
          type: 'command',
          q: 'Show how full the root disk `/` is, in readable units.',
          accept: ['df -h /', 'df -h'],
          hint: 'disk free, human-readable.',
          why: '`df -h` shows Size, Used, Avail and Use%. Near 100% means trouble.',
        },
      },
      {
        lab: 5,
        think: 'df tells you WHICH disk. du tells you WHICH folder or file. Sort so the biggest is last.',
        question: {
          type: 'command',
          q: 'Show the size of each item in `/tmp/exam/app/logs`, sorted smallest to largest.',
          accept: ['du -sh /tmp/exam/app/logs/* | sort -h'],
          hint: 'du with summary and human flags, piped into sort that understands K, M, G.',
          why: '`du -sh` gives one total per item, `sort -h` sorts 4.0K before 200M. `old-debug.log` is the culprit.',
        },
      },
      {
        lab: 3,
        think: 'On a real server you do not know where the big file is. Ask find to search by size.',
        question: {
          type: 'command',
          q: 'Find all **files** bigger than **100MB** under `/tmp/exam`.',
          accept: ['find /tmp/exam -type f -size +100M', 'find /tmp/exam -size +100M -type f', 'find /tmp/exam -size +100M'],
          hint: 'find with a type and a size.',
          why: '`-size +100M` means bigger than 100MB. On a real server add `2>/dev/null` when searching from `/`.',
        },
      },
      {
        lab: 2,
        think: 'It is an old debug log nobody needs. Delete only that one file. Read the path twice.',
        question: {
          type: 'command',
          q: 'Delete `/tmp/exam/app/logs/old-debug.log`.',
          accept: ['rm /tmp/exam/app/logs/old-debug.log', 'rm -f /tmp/exam/app/logs/old-debug.log'],
          hint: 'One file, no folder. You do not need -r.',
          why: 'Plain `rm` is enough for one file. Never reach for `rm -rf` by habit.',
        },
      },
    ],
  },
  {
    id: 'fix',
    title: 'Fix the config and the script',
    story: 'Disk is fine. Now fix the config safely, then get the restart script working.',
    tasks: [
      {
        lab: 2,
        think: 'Before you touch any config on a server, make a backup. One copy command saves your day.',
        question: {
          type: 'command',
          q: 'Back up `/tmp/exam/app/config/app.conf` as `app.conf.bak` in the same folder.',
          accept: [
            'cp /tmp/exam/app/config/app.conf /tmp/exam/app/config/app.conf.bak',
            'cd /tmp/exam/app/config && cp app.conf app.conf.bak',
          ],
          hint: 'copy, source then destination.',
          why: 'If your edit breaks the app, `cp app.conf.bak app.conf` puts it back.',
        },
      },
      {
        lab: 2,
        think: 'You need to ADD one line. `>` would wipe the file. Use the one that appends.',
        question: {
          type: 'command',
          q: 'Add the line `log_level=info` to the end of `/tmp/exam/app/config/app.conf` without an editor.',
          accept: ['echo "log_level=info" >> /tmp/exam/app/config/app.conf'],
          hint: 'echo plus the safe redirect.',
          why: '`>>` appends. A single `>` would replace the whole config with one line.',
        },
      },
      {
        lab: 2,
        think: 'You opened app.conf in vim, changed env=dev to env=prod. Now save and leave.',
        question: {
          type: 'mcq',
          q: 'In vim, after editing, what do you press to **save and quit**?',
          options: ['`Ctrl+S` then `Ctrl+Q`', '`Esc` then `:wq`', '`Esc` then `:q!`', '`i` then `Enter`'],
          answer: 1,
          why: '`Esc` returns to normal mode, `:wq` = write and quit. `:q!` quits WITHOUT saving.',
        },
      },
      {
        lab: 4,
        think: '`./restart.sh` says "Permission denied". The file has no x. Add it.',
        question: {
          type: 'command',
          q: 'Make `/tmp/exam/app/restart.sh` executable.',
          accept: ['chmod +x /tmp/exam/app/restart.sh', 'chmod 755 /tmp/exam/app/restart.sh', 'chmod u+x /tmp/exam/app/restart.sh'],
          hint: 'change mode, add execute.',
          why: '`+x` adds execute. Now `./restart.sh` runs.',
        },
      },
      {
        lab: 4,
        think: 'Configs often hold passwords. Only the owner should read and write it. Think in numbers: rw- --- ---.',
        question: {
          type: 'command',
          q: 'Lock `/tmp/exam/app/config/app.conf` so **only the owner** can read and write it. Use numbers.',
          accept: ['chmod 600 /tmp/exam/app/config/app.conf'],
          hint: 'r=4, w=2. Owner gets 6, the rest get 0.',
          why: '`600` = rw for the owner, nothing for group and others.',
        },
      },
    ],
  },
  {
    id: 'process',
    title: 'The stuck process',
    story: 'The app still feels slow. Something old is running. Find it, stop it, then check the port.',
    tasks: [
      {
        lab: 5,
        think: 'You know the process name (sleep), not its PID. List processes and filter by name.',
        question: {
          type: 'command',
          q: 'Find the PID of the `sleep` process.',
          accept: ['pgrep sleep', 'pgrep -a sleep', 'ps aux | grep sleep', 'pidof sleep'],
          hint: 'process list plus a filter, or a tool that greps processes.',
          why: '`ps aux | grep sleep` shows the full line, the PID is the 2nd column. `pgrep -a` is shorter.',
        },
      },
      {
        lab: 5,
        think: 'Always ask nicely first, so the app can clean up. Force only if it ignores you.',
        question: {
          type: 'command',
          q: 'The PID is `4321`. Stop it the **gentle** way.',
          accept: ['kill 4321', 'kill -15 4321', 'kill -TERM 4321', 'kill -SIGTERM 4321'],
          hint: 'No number needed for the default signal.',
          why: 'Plain `kill` sends SIGTERM (15). Use `kill -9 4321` only if it is still alive after a few seconds.',
        },
      },
      {
        lab: 5,
        think: 'The app should listen on 8080. List listening ports with the process name, then filter.',
        question: {
          type: 'command',
          q: 'Check which process is listening on port **8080**.',
          accept: ['ss -tulnp | grep :8080', 'ss -tulnp | grep 8080', 'ss -tlnp | grep :8080', 'ss -tlnp | grep 8080'],
          hint: 'socket statistics with 5 flags, piped into grep.',
          why: '`-t` TCP, `-u` UDP, `-l` listening, `-n` numbers, `-p` process. Empty output = nothing is listening, so the app is down.',
        },
      },
    ],
  },
  {
    id: 'automate',
    title: 'Make it stick',
    story: 'Fixed. Now set the environment for the app and schedule a restart so it stays healthy.',
    tasks: [
      {
        lab: 6,
        think: 'The app (a child process) must see the variable. A plain assignment is not enough.',
        question: {
          type: 'command',
          q: 'Set `APP_ENV` to `prod` so child processes can see it.',
          accept: ['export APP_ENV=prod'],
          hint: 'One word in front of the assignment.',
          why: '`export` passes it to child processes. Add the same line to `~/.bashrc` to keep it after logout.',
        },
      },
      {
        lab: 6,
        think: 'Fields: minute, hour, day, month, weekday. Cron has a tiny PATH, so use the full path.',
        question: {
          type: 'text',
          q: 'Write the cron line: run `/tmp/exam/app/restart.sh` **every day at 03:00**.',
          accept: [
            '0 3 * * * /tmp/exam/app/restart.sh',
            '00 3 * * * /tmp/exam/app/restart.sh',
            '0 03 * * * /tmp/exam/app/restart.sh',
            '0 3 * * * /tmp/exam/app/restart.sh >> /tmp/exam/restart.log 2>&1',
          ],
          placeholder: 'm h dom mon dow command',
          why: '`0 3 * * *` = minute 0, hour 3, every day. Add `>> /tmp/exam/restart.log 2>&1` to keep its output.',
        },
      },
      {
        lab: 6,
        think: 'Two keys sit side by side: e and r. One edits, one deletes everything.',
        question: {
          type: 'mcq',
          q: 'You want to change that job to 04:00. Which command do you use?',
          options: ['`crontab -r`', '`crontab -l`', '`crontab -e`', '`cron -edit`'],
          answer: 2,
          why: '`-e` edits. `-l` only lists. `-r` removes ALL your jobs with no question.',
        },
      },
      {
        lab: 0,
        think: 'Think about the order you just followed.',
        question: {
          type: 'mcq',
          q: 'A new incident. What is the best **first** move?',
          options: ['Restart the server', 'Edit the config in /etc', 'Check health and read the logs', 'Run kill -9 on the app'],
          answer: 2,
          why: 'Health and logs tell you WHY. Only then fix the config or the process. Restarting first hides the evidence.',
        },
      },
    ],
  },
]

export const examTotal = examPhases.reduce((n, p) => n + p.tasks.length, 0)
