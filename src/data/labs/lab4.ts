import type { Lab } from '../types'

const lab4: Lab = {
  id: 4,
  slug: 'permissions',
  title: 'Permissions & Scripts',
  tagline: 'Read ls -l permissions, fix Permission denied, and run your own scripts.',
  minutes: 30,
  keyCommands: ['ls -l', 'chmod +x', 'chmod 755', 'chmod u+x', 'chown', 'chown -R', './script.sh'],
  goals: [
    'Read rwx permissions and turn them into numbers',
    'Make a script executable and run it',
    'Use chmod and chown to fix Permission denied',
  ],
  theory: {
    id: 'why',
    title: 'Why this matters',
    blocks: [
      {
        kind: 'text',
        body: 'Every file has an **owner**, a **group** and **permissions**. Permissions decide who can **read**, **write** or **run** the file. "Permission denied" is one of the most common errors on a server.',
      },
      { kind: 'diagram', id: 'permission-bits', caption: 'rwx for user, group and others. Each letter has a number: r=4, w=2, x=1' },
      {
        kind: 'text',
        body: 'Add the numbers per group: `rwx` = 4+2+1 = **7**, `r-x` = 4+0+1 = **5**, `r--` = **4**, `rw-` = **6**.',
      },
    ],
  },
  sections: [
    {
      id: 'read',
      title: 'Read the permissions',
      blocks: [
        {
          kind: 'output',
          command: 'ls -l app.sh',
          body: '-rwxr-xr-- 1 ubuntu devops 52 Nov 27 10:05 app.sh',
        },
        {
          kind: 'table',
          head: ['Part', 'Value', 'Meaning'],
          rows: [
            ['type', '`-`', 'normal file (`d` = folder)'],
            ['user (u)', '`rwx`', 'owner `ubuntu` can read, write, run'],
            ['group (g)', '`r-x`', 'group `devops` can read and run'],
            ['others (o)', '`r--`', 'everyone else can only read'],
          ],
        },
        {
          kind: 'tip',
          body: 'For a **folder**, `x` means "can enter it" (`cd`). Without `x` you cannot open the folder.',
        },
      ],
    },
    {
      id: 'numbers',
      title: 'Permission numbers',
      blocks: [
        {
          kind: 'table',
          head: ['Number', 'Letters', 'Typical use'],
          rows: [
            ['`755`', '`rwxr-xr-x`', 'scripts, folders'],
            ['`644`', '`rw-r--r--`', 'normal files, configs'],
            ['`600`', '`rw-------`', 'private keys (`~/.ssh/id_rsa`, `.pem`)'],
            ['`700`', '`rwx------`', 'private folders (`~/.ssh`)'],
            ['`754`', '`rwxr-xr--`', 'owner all, group read and run, others read'],
            ['`777`', '`rwxrwxrwx`', 'everyone can do everything. Almost never!'],
          ],
        },
      ],
    },
    {
      id: 'script',
      title: 'Make a script executable',
      blocks: [
        {
          kind: 'code',
          title: 'Create the script',
          lines: [
            { cmd: 'mkdir -p /tmp/lab && cd /tmp/lab', note: '-p = create parents, no error if it exists' },
            { cmd: "cat > hello.sh << 'EOF'", note: 'start writing a file. Type the lines below, then EOF alone to finish' },
            { cmd: '#!/bin/bash' },
            { cmd: 'echo "Hello from $(hostname) at $(date)"' },
            { cmd: 'EOF' },
          ],
        },
        {
          kind: 'text',
          body: '`#!/bin/bash` is the **shebang**. It tells Linux which program runs the script.',
        },
        {
          kind: 'output',
          command: 'ls -l hello.sh',
          body: '-rw-r--r-- 1 root root 59 Nov 27 10:12 hello.sh',
        },
        { kind: 'text', body: 'No `x` anywhere. Try to run it:' },
        {
          kind: 'output',
          command: './hello.sh',
          body: 'bash: ./hello.sh: Permission denied',
        },
        {
          kind: 'code',
          title: 'Add execute and run again',
          lines: [
            { cmd: 'chmod +x hello.sh', note: '+x = add execute permission' },
            { cmd: 'ls -l hello.sh' },
            { cmd: './hello.sh', note: './ = "this file, in the current folder"' },
          ],
        },
        {
          kind: 'output',
          command: 'ls -l hello.sh',
          body: '-rwxr-xr-x 1 root root 59 Nov 27 10:12 hello.sh',
        },
        {
          kind: 'output',
          command: './hello.sh',
          body: 'Hello from ubuntu-vm at Thu Nov 27 10:13:02 UTC 2025',
        },
        {
          kind: 'tip',
          body: '`bash hello.sh` also works **without** `+x`. Here bash reads the file itself, so the file does not need to be executable.',
        },
      ],
    },
    {
      id: 'chmod',
      title: 'chmod: numbers or letters',
      blocks: [
        {
          kind: 'code',
          title: 'Numeric: set everything at once',
          lines: [
            { cmd: 'chmod 755 hello.sh', note: 'rwxr-xr-x' },
            { cmd: 'chmod 600 secret.key', note: 'rw-------: owner only' },
          ],
        },
        {
          kind: 'code',
          title: 'Symbolic: change one thing',
          lines: [
            { cmd: 'chmod u+x file', note: 'u = user (owner). + = add. x = execute' },
            { cmd: 'chmod g-w file', note: 'g = group. - = remove. w = write' },
            { cmd: 'chmod o-rwx file', note: 'o = others. Remove everything' },
            { cmd: 'chmod -R 755 /tmp/lab/app', note: '-R = recursive: the folder and everything inside' },
          ],
        },
        {
          kind: 'table',
          head: ['Letter', 'Meaning'],
          rows: [
            ['`u` `g` `o` `a`', 'user, group, others, all'],
            ['`+` `-` `=`', 'add, remove, set exactly'],
            ['`r` `w` `x`', 'read, write, execute'],
          ],
        },
      ],
    },
    {
      id: 'chown',
      title: 'chown: change the owner',
      blocks: [
        {
          kind: 'code',
          lines: [
            { cmd: 'useradd testuser', note: 'create a test user (needs root)' },
            { cmd: 'chown testuser hello.sh', note: 'change the owner' },
            { cmd: 'chown testuser:testuser hello.sh', note: 'owner:group, both at once' },
            { cmd: 'chown -R testuser:testuser /tmp/lab/app', note: '-R = recursive' },
            { cmd: 'ls -l hello.sh' },
            { cmd: 'sudo -u testuser ./hello.sh', note: '-u = run as that user. Good way to test access' },
          ],
        },
        {
          kind: 'output',
          command: 'ls -l hello.sh',
          body: '-rwxr-xr-x 1 testuser testuser 59 Nov 27 10:12 hello.sh',
        },
        {
          kind: 'warn',
          title: 'The 3 usual causes of Permission denied',
          body: '1. Wrong **owner**: fix with `chown`.\n2. No **x** on a script: fix with `chmod +x`.\n3. You need **root**: use `sudo`.\n\nDo not "fix" it with `chmod 777`. That gives everyone write access and is a security risk.',
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'command',
      q: 'The script `hello.sh` in your current folder has no `x`. Make it executable.',
      accept: ['chmod +x hello.sh', 'chmod u+x hello.sh', 'chmod a+x hello.sh', 'chmod 755 hello.sh'],
      hint: 'Use chmod with a symbol that adds execute.',
      why: '`+x` adds execute. `755` also works because it sets `rwxr-xr-x`.',
    },
    {
      type: 'command',
      q: 'Run `hello.sh` from the current folder (it is already executable).',
      accept: ['./hello.sh', 'bash hello.sh'],
      hint: 'Linux needs to know the file is in this folder.',
      why: '`./` means "this folder". Without it, Linux only looks in `$PATH`.',
    },
    {
      type: 'command',
      q: 'Set `secret.txt` so only the owner can read and write it. Use **numbers**.',
      accept: ['chmod 600 secret.txt'],
      hint: 'rw- = 6, and the others get 0.',
    },
    {
      type: 'command',
      q: 'Remove write permission from the **group** on `file.conf`. Use letters.',
      accept: ['chmod g-w file.conf'],
      hint: 'g, then a minus, then the permission letter.',
    },
    {
      type: 'command',
      q: 'Give owner **and** group `testuser` to `/tmp/lab/app` and everything inside it.',
      accept: ['chown -R testuser:testuser /tmp/lab/app'],
      hint: 'You need the recursive flag and the owner:group form.',
      why: '`-R` goes into the folder. `testuser:testuser` sets owner and group.',
    },
    {
      type: 'command',
      q: 'SSH says the key `key.pem` has "permissions too open". Fix it.',
      accept: ['chmod 600 key.pem', 'chmod 400 key.pem'],
      hint: 'Private keys must be readable only by the owner.',
      why: '`600` (or `400`) is what SSH wants for private keys.',
    },
    {
      type: 'command',
      q: 'Set `755` on the folder `/tmp/lab/app` and everything inside it.',
      accept: ['chmod -R 755 /tmp/lab/app'],
      hint: 'One flag makes chmod go inside the folder.',
    },
    {
      type: 'mcq',
      q: 'What does `chmod 754 file` mean?',
      options: [
        'owner rwx, group r-x, others r--',
        'owner rwx, group rw-, others r--',
        'owner r-x, group rwx, others r--',
        'everyone can read, write and run',
      ],
      answer: 0,
      why: '7 = rwx, 5 = r-x, 4 = r--.',
    },
    {
      type: 'mcq',
      q: '`./deploy.sh` gives "Permission denied". `ls -l` shows `-rw-r--r--`. What is the best fix?',
      options: ['chmod 777 deploy.sh', 'chmod +x deploy.sh', 'rm deploy.sh', 'chown -R root /'],
      answer: 1,
      why: 'The file has no `x`. Add only what is missing. `777` works but is a security risk.',
    },
  ],
}

export default lab4
