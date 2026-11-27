import type { Lab } from '../types'

const lab6: Lab = {
  id: 6,
  slug: 'env-and-cron',
  title: 'Environment Variables & Cron Jobs',
  tagline: 'Set variables that programs can see, and run scripts on a schedule.',
  minutes: 30,
  keyCommands: ['env', 'export', 'echo $VAR', 'source ~/.bashrc', 'crontab -l', 'crontab -e'],
  goals: [
    'Export a variable so child programs can read it',
    'Keep a variable after you close the terminal',
    'Write cron lines and run your own scheduled job',
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'Apps read settings like `DB_HOST` or `APP_ENV` from **environment variables**. Cron runs your scripts **on a schedule**, for example a backup every night. You will use both every week.',
      },
      { kind: 'diagram', id: 'env-scope', caption: 'A plain variable stays in your shell. export shares it with child programs' },
    ],
  },
  sections: [
    {
      id: 'env',
      title: 'Environment variables',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'env', note: 'list all environment variables' },
            { cmd: 'echo $HOME $USER', note: '$ = "give me the value of"' },
            { cmd: 'APP_ENV=dev', note: 'shell variable: only this shell sees it' },
            { cmd: "bash -c 'echo $APP_ENV'", note: 'bash -c = run a command in a child shell. It prints an empty line' },
            { cmd: 'export APP_ENV=dev', note: 'export = child programs can see it too' },
            { cmd: "bash -c 'echo $APP_ENV'", note: 'now it prints dev' },
            { cmd: 'unset APP_ENV', note: 'remove the variable' },
          ],
        },
        {
          kind: 'output',
          command: 'echo $HOME $USER',
          body: '/root root',
        },
        {
          kind: 'output',
          command: "bash -c 'echo $APP_ENV'",
          body: 'dev',
        },
        {
          kind: 'tip',
          title: 'What is $PATH?',
          body: '`$PATH` is the list of folders where Linux looks for commands. This is why `ls` works and you do not type `/usr/bin/ls`.',
        },
      ],
    },
    {
      id: 'persist',
      title: 'Keep a variable after closing the terminal',
      blocks: [
        {
          kind: 'text',
          body: 'Variables disappear with the terminal. Put the `export` line in `~/.bashrc`. Every new shell reads this file.',
        },
        {
          kind: 'code',
          lines: [
            { cmd: "echo 'export APP_ENV=prod' >> ~/.bashrc", note: '>> = append. Never use > here, it erases the file' },
            { cmd: 'source ~/.bashrc', note: 'reload now, without opening a new terminal' },
            { cmd: 'echo $APP_ENV' },
          ],
        },
        {
          kind: 'output',
          command: 'echo $APP_ENV',
          body: 'prod',
        },
      ],
    },
    {
      id: 'cron',
      title: 'Cron: run commands on a schedule',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'crontab -l', note: '-l = list your cron jobs' },
            { cmd: 'crontab -e', note: '-e = edit (choose vim or nano if asked)' },
            { cmd: 'systemctl status cron', note: 'is the cron service running?' },
          ],
        },
        {
          kind: 'warn',
          title: 'Never type crontab -r by mistake',
          body: '`crontab -r` removes **all** your jobs at once, with no question. `e` and `r` are next to each other on the keyboard. Always use `crontab -e` and delete the line you want.',
        },
        { kind: 'diagram', id: 'cron-fields', caption: '5 time fields, then the command' },
        {
          kind: 'table',
          head: ['Schedule', 'Meaning'],
          rows: [
            ['`* * * * *`', 'every minute'],
            ['`*/5 * * * *`', 'every 5 minutes'],
            ['`0 * * * *`', 'every hour, at minute 0'],
            ['`30 2 * * *`', 'every day at 02:30'],
            ['`0 9 * * 1-5`', '09:00, Monday to Friday'],
            ['`0 0 1 * *`', 'midnight on the 1st of every month'],
          ],
        },
        {
          kind: 'tip',
          body: 'Order: **minute, hour, day of month, month, day of week**. `*` = every. `*/5` = every 5. `1-5` = from 1 to 5. Sunday is 0 (or 7).',
        },
      ],
    },
    {
      id: 'gotchas',
      title: 'Cron gotchas',
      blocks: [
        {
          kind: 'steps',
          items: [
            'Cron has a very small `PATH`. Use **full paths**: `/usr/bin/df`, `/tmp/lab/health.sh`.',
            'Cron output disappears. Save it: `>> /tmp/lab/cron.log 2>&1` (`2>&1` = errors go to the same file).',
            'The script needs `chmod +x`.',
            'Check if cron ran: `grep CRON /var/log/syslog` or `journalctl -u cron`.',
          ],
        },
        {
          kind: 'output',
          command: 'grep CRON /var/log/syslog | tail -n 2',
          body: 'Nov 27 10:31:01 vm CRON[5120]: (root) CMD (/tmp/lab/health.sh >> /tmp/lab/health.log 2>&1)\nNov 27 10:32:01 vm CRON[5133]: (root) CMD (/tmp/lab/health.sh >> /tmp/lab/health.log 2>&1)',
        },
      ],
    },
  ],
  mission: {
    title: 'Run a cron job',
    brief: 'Create a health-check script that logs the time, load and disk usage every minute.',
    steps: [
      { cmd: 'mkdir -p /tmp/lab && cd /tmp/lab', note: 'work folder' },
      { cmd: "cat > health.sh << 'EOF'", note: 'start the script. Type the 4 lines below, then EOF alone' },
      { cmd: '#!/bin/bash' },
      { cmd: 'echo "=== $(date) ==="' },
      { cmd: 'uptime' },
      { cmd: 'df -h / | tail -n 1', note: 'only the last line: the root disk' },
      { cmd: 'free -h | grep Mem', note: 'only the memory line' },
      { cmd: 'EOF' },
      { cmd: 'chmod +x health.sh' },
      { cmd: './health.sh', note: 'test it by hand first!' },
      { cmd: 'crontab -e', note: 'add the next line, then save (:wq in vim)' },
      { cmd: '* * * * * /tmp/lab/health.sh >> /tmp/lab/health.log 2>&1', note: 'every minute, full paths, output saved' },
      { cmd: 'crontab -l', note: 'confirm it is saved' },
      { cmd: 'tail -f /tmp/lab/health.log', note: 'wait 2 to 3 minutes. New entries appear' },
      { cmd: 'grep CRON /var/log/syslog | tail -n 5', note: 'proof that cron ran it' },
    ],
    done: '`health.log` has at least 3 entries, one minute apart. Then change the schedule to every 5 minutes, and finally remove the job with `crontab -e` (not `crontab -r`).',
  },
  quiz: [
    {
      type: 'command',
      q: 'Export a variable `DB_HOST` with the value `localhost`.',
      accept: ['export DB_HOST=localhost'],
      hint: 'The word that shares a variable with child programs.',
    },
    {
      type: 'command',
      q: 'Prove a child process sees `DB_HOST`: run a child bash that prints it.',
      accept: ["bash -c 'echo $DB_HOST'", 'bash -c "echo $DB_HOST"', "sh -c 'echo $DB_HOST'"],
      hint: 'bash with -c and a quoted command.',
      why: 'If `export` was used, the child prints `localhost`. Without it, the line is empty.',
    },
    {
      type: 'command',
      q: 'Add the line `export DB_HOST=localhost` to the end of `~/.bashrc`.',
      accept: [
        "echo 'export DB_HOST=localhost' >> ~/.bashrc",
        'echo "export DB_HOST=localhost" >> ~/.bashrc',
      ],
      hint: 'echo with a quoted line, and the append redirect.',
      why: '`>>` adds to the file. `>` would erase it.',
    },
    {
      type: 'command',
      q: 'Reload `~/.bashrc` in your current shell.',
      accept: ['source ~/.bashrc', '. ~/.bashrc'],
      hint: 'A word meaning "load this file now".',
    },
    {
      type: 'command',
      q: 'List your cron jobs.',
      accept: ['crontab -l'],
      hint: 'It is crontab, not cron.',
    },
    {
      type: 'text',
      q: 'Write the cron line: every day at **11:45 PM** run `/opt/backup.sh`.',
      accept: ['45 23 * * * /opt/backup.sh'],
      placeholder: 'm h dom mon dow command',
      why: 'Minute 45, hour 23 (24 hour clock), then `* * *` for every day, month and weekday.',
    },
    {
      type: 'text',
      q: 'Write the cron line: every **10 minutes**, Monday to Friday, run `/opt/check.sh`.',
      accept: ['*/10 * * * 1-5 /opt/check.sh', '*/10 * * * mon-fri /opt/check.sh'],
      placeholder: 'm h dom mon dow command',
      why: '`*/10` = every 10 minutes. `1-5` = Monday to Friday.',
    },
    {
      type: 'mcq',
      q: 'You ran `APP_ENV=dev` (no export). What does `bash -c \'echo $APP_ENV\'` print?',
      options: ['dev', 'An empty line', 'An error', 'prod'],
      answer: 1,
      why: 'Without `export`, only the current shell knows the variable. The child shell sees nothing.',
    },
    {
      type: 'mcq',
      q: 'Your cron script works by hand but not in cron. What is the most likely cause?',
      options: [
        'Cron cannot run bash scripts',
        'The script uses commands without full paths, and cron has a small PATH',
        'Cron only runs on Sundays',
        'crontab -l deleted the job',
      ],
      answer: 1,
      why: 'Cron has a tiny `PATH`. Use full paths like `/usr/bin/df` and check the log.',
    },
  ],
}

export default lab6
