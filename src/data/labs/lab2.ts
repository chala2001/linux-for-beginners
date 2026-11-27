import type { Lab } from '../types'

const lab2: Lab = {
  id: 2,
  slug: 'files-and-vim',
  title: 'Creating & Editing Files',
  tagline: 'Make, copy, move and delete files safely, and edit configs with vim.',
  minutes: 25,
  keyCommands: ['mkdir -p', 'touch', 'echo >', 'echo >>', 'cp -r', 'mv', 'rm -rf', 'vim'],
  goals: [
    'Create folders and files from the terminal',
    'Write text into a file without an editor, and know > from >>',
    'Copy, move and delete safely',
    'Open, edit, save and quit a file in vim',
  ],
  setup: [
    { cmd: 'mkdir -p /tmp/lab/app/logs', note: '-p = create parent folders too, no error if they exist' },
    { cmd: 'cd /tmp/lab', note: 'all practice happens here' },
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'On a server you often have **no mouse and no editor window**. You create files, write config lines and fix mistakes with a few short commands.',
      },
      { kind: 'diagram', id: 'redirect', caption: 'Redirect: send command output into a file' },
      {
        kind: 'text',
        body: '`>` **overwrites** the file. `>>` **adds to the end**. One extra `>` can save your file, or erase it.',
      },
    ],
  },
  sections: [
    {
      id: 'create',
      title: 'Create files and write to them',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'touch notes.txt', note: 'create an empty file (or update its time if it exists)' },
            { cmd: 'echo "hello" > notes.txt', note: '> = write. It OVERWRITES the file' },
            { cmd: 'echo "world" >> notes.txt', note: '>> = append to the end' },
            { cmd: 'cat notes.txt', note: 'print the file' },
          ],
        },
        {
          kind: 'output',
          command: 'cat notes.txt',
          body: 'hello\nworld',
        },
        {
          kind: 'warn',
          title: 'One > can erase a file',
          body: 'Using `>` on a real config file by mistake wipes it. Use `>>` when you only want to add a line.',
        },
        {
          kind: 'tip',
          title: 'Chain commands with &&',
          body: '`cmd1 && cmd2` runs the second command **only if the first one worked**. Example: `mkdir -p /tmp/lab/config && touch /tmp/lab/config/app.conf`.',
        },
      ],
    },
    {
      id: 'copy-move-delete',
      title: 'Copy, move, delete',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'cp notes.txt notes.bak', note: 'copy a file' },
            { cmd: 'cp -r app app_backup', note: '-r = recursive. Needed to copy a folder' },
            { cmd: 'mv notes.bak old.txt', note: 'move or rename (same command)' },
            { cmd: 'mv old.txt app/', note: 'move into a folder' },
            { cmd: 'rm app/old.txt', note: 'delete a file. No recycle bin!' },
            { cmd: 'rm -r app_backup', note: '-r = delete a folder and everything inside' },
          ],
        },
        {
          kind: 'flags',
          command: 'rm',
          flags: [
            { flag: '-r', meaning: 'recursive: go into folders and delete the contents' },
            { flag: '-f', meaning: 'force: no questions, no errors for missing files' },
          ],
        },
        {
          kind: 'warn',
          title: 'rm -rf is dangerous',
          body: '`rm -rf` deletes without asking and cannot be undone. **Check the path twice.** `rm -rf /` deletes the whole system, the most famous Linux mistake. A stray space like `rm -rf /tmp/lab /` is just as bad.',
        },
      ],
    },
    {
      id: 'vim',
      title: 'vim survival kit',
      blocks: [
        {
          kind: 'code',
          lines: [{ cmd: 'vim notes.txt', note: 'open the file. vim starts in normal mode: typing does NOT write text' }],
        },
        {
          kind: 'table',
          head: ['Key', 'What it does'],
          rows: [
            ['`i`', 'insert mode: start typing'],
            ['`Esc`', 'back to normal mode (press it when lost)'],
            ['`:wq`', 'save and quit'],
            ['`:q!`', 'quit **without** saving'],
            ['`/error`', 'search for "error". `n` = next match'],
            ['`dd`', 'delete the current line'],
            ['`u`', 'undo'],
            ['`gg` / `G`', 'go to the top / bottom of the file'],
          ],
        },
        {
          kind: 'steps',
          items: [
            'Open: `vim /tmp/lab/config/app.conf`',
            'Search: type `/dev` and press Enter',
            'Press `i` to insert, then change `dev` to `prod`',
            'Press `Esc`, then type `:wq` and Enter',
            'Check: `cat /tmp/lab/config/app.conf`',
          ],
        },
        {
          kind: 'tip',
          title: 'Stuck in vim?',
          body: 'Press `Esc` a few times, then type `:q!` and Enter. You are out, and nothing is saved.',
        },
      ],
    },
    {
      id: 'example',
      title: 'Full example: a config file',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'mkdir -p /tmp/lab/config && touch /tmp/lab/config/app.conf', note: 'folder and empty file' },
            { cmd: 'echo "port=8080" > /tmp/lab/config/app.conf', note: 'first line: > is fine, the file is new' },
            { cmd: 'echo "env=dev" >> /tmp/lab/config/app.conf', note: 'second line: >> adds, does not erase' },
            { cmd: 'cat /tmp/lab/config/app.conf', note: 'check the result' },
          ],
        },
        {
          kind: 'output',
          command: 'cat /tmp/lab/config/app.conf',
          body: 'port=8080\nenv=dev',
        },
        {
          kind: 'code',
          title: 'Back up, then delete the original',
          lines: [
            { cmd: 'cd /tmp/lab/config', note: 'go to the folder' },
            { cmd: 'cp app.conf app.conf.bak && rm app.conf', note: 'rm runs only if cp worked' },
            { cmd: 'ls', note: 'only the backup is left' },
          ],
        },
        {
          kind: 'output',
          command: 'ls',
          body: 'app.conf.bak',
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'command',
      q: 'In **one command line**, create the folder `/tmp/lab/config` and then the empty file `/tmp/lab/config/app.conf`.',
      accept: ['mkdir -p /tmp/lab/config && touch /tmp/lab/config/app.conf'],
      hint: 'Two commands joined with &&. The folder needs -p.',
      why: '`&&` runs `touch` only if `mkdir` worked.',
    },
    {
      type: 'command',
      q: 'Without an editor: write `port=8080` into `/tmp/lab/config/app.conf`, then **add** `env=dev` on a second line. One command line.',
      accept: ['echo "port=8080" > /tmp/lab/config/app.conf && echo "env=dev" >> /tmp/lab/config/app.conf'],
      hint: 'First > (new content), then >> (add).',
      why: 'The first `>` starts the file fresh. The second must be `>>`, or `port=8080` would be erased.',
    },
    {
      type: 'command',
      q: 'Open `/tmp/lab/config/app.conf` in the vim editor.',
      accept: ['vim /tmp/lab/config/app.conf', 'vi /tmp/lab/config/app.conf'],
      hint: 'The editor name, then the full path.',
    },
    {
      type: 'command',
      q: 'You are in `/tmp/lab/config`. Back up `app.conf` as `app.conf.bak`, and **then** delete `app.conf`. One command line.',
      accept: ['cp app.conf app.conf.bak && rm app.conf', 'cp app.conf app.conf.bak && rm -f app.conf'],
      hint: 'cp first, rm second, joined with &&.',
      why: 'If `cp` fails, `&&` stops, so you never delete a file without a backup.',
    },
    {
      type: 'command',
      q: 'You are in `/tmp/lab`. Copy the whole folder `app` to a new folder `app_backup`.',
      accept: ['cp -r app app_backup', 'cp -R app app_backup'],
      hint: 'Folders need a recursive flag.',
    },
    {
      type: 'command',
      q: 'You are in `/tmp/lab`. Delete the folder `app_backup` and everything inside it.',
      accept: ['rm -r app_backup', 'rm -rf app_backup', 'rm -fr app_backup'],
      hint: 'rm with a recursive flag.',
      why: '`-r` is enough. `-f` only removes the questions. Always check the path first.',
    },
    {
      type: 'mcq',
      q: 'You are inside vim and typed a wrong change. How do you quit **without** saving?',
      options: ['`:wq`', '`:q!`', '`dd`', '`i`'],
      answer: 1,
      why: '`:q!` quits and throws the changes away. `:wq` saves and quits.',
    },
    {
      type: 'mcq',
      q: 'What is the difference between `>` and `>>`?',
      options: [
        'No difference',
        '`>` overwrites the file, `>>` adds to the end',
        '`>` adds to the end, `>>` overwrites the file',
        '`>` copies a file, `>>` moves it',
      ],
      answer: 1,
      why: 'One `>` erases the old content first. `>>` keeps it and appends.',
    },
    {
      type: 'mcq',
      q: 'Why is `rm -rf /` the most famous Linux mistake?',
      options: [
        'It reboots the server',
        'It only deletes your home folder',
        'It force-deletes everything from the root folder down',
        'It asks for a password and fails',
      ],
      answer: 2,
      why: '`-r` goes into every folder, `-f` never asks. From `/`, that is the whole system.',
    },
  ],
}

export default lab2
