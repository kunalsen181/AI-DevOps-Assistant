Ansible
Configuration Management

Ansible automates provisioning, configuration, and application deployment across many machines. Unlike Terraform (which mainly provisions infrastructure), Ansible focuses on configuring what runs on that infrastructure — installing packages, managing files, restarting services. It's agentless: it connects over SSH (or WinRM for Windows) and requires no daemon on managed hosts, only Python.

Inventory

The inventory lists the hosts Ansible manages, optionally grouped.

ini
[webservers]
web1.example.com
web2.example.com ansible_host=10.0.1.12

[dbservers]
db1.example.com

[all:vars]
ansible_user=deploy

Dynamic inventories (scripts or plugins) can pull hosts from a cloud provider instead of a static file.

Playbooks

A playbook is a YAML file describing a series of automation steps (plays) applied to groups of hosts.

yaml
- name: Configure web servers
  hosts: webservers
  become: true
  vars:
    app_port: 8080
  tasks:
    - name: Install nginx
      apt:
        name: nginx
        state: present
        update_cache: true

    - name: Copy nginx config
      template:
        src: nginx.conf.j2
        dest: /etc/nginx/nginx.conf
      notify: Restart nginx

  handlers:
    - name: Restart nginx
      service:
        name: nginx
        state: restarted
Tasks and Modules

A task calls a module — a unit of work like apt, yum, copy, template, service, user, file, command, shell, git. Prefer purpose-built modules (apt, copy) over command/shell because modules are idempotent and report accurate change status; shell/command run raw commands and Ansible can't tell if they actually changed anything.

Variables

Variables can be defined in playbooks, inventory, group_vars/, host_vars/, or passed via --extra-vars. Precedence (roughly, lowest to highest): role defaults → inventory vars → playbook vars → --extra-vars (always wins).

yaml
vars:
  app_version: "1.4.0"
tasks:
  - debug:
      msg: "Deploying version {{ app_version }}"
Handlers

Handlers are tasks that only run when notified by another task (typically to restart a service after its config changes), and only run once even if notified multiple times, at the end of the play.

Roles

A role is a standardized directory structure for organizing reusable playbook content:

roles/
  nginx/
    tasks/main.yml
    handlers/main.yml
    templates/
    files/
    defaults/main.yml
    vars/main.yml

Roles let you package "install and configure nginx" once and reuse it across many playbooks:

yaml
- hosts: webservers
  roles:
    - nginx
    - app
Idempotency

A core Ansible principle: running the same playbook multiple times should produce the same end state without unintended side effects. If nginx is already installed, apt: name=nginx state=present reports "ok" (no change) rather than failing or reinstalling. This is why built-in modules are preferred over raw shell commands — a shell: apt-get install nginx would report "changed" every run regardless of actual state.

Common Commands
Command	Purpose
ansible all -m ping	Test connectivity to all inventory hosts
ansible-playbook site.yml	Run a playbook
ansible-playbook site.yml --check	Dry-run (no changes made)
ansible-playbook site.yml --diff	Show file diffs for changes
ansible-playbook site.yml -l webservers	Limit run to a host group
ansible-playbook site.yml --tags deploy	Run only tasks tagged deploy
ansible-doc -l	List available modules
ansible-vault encrypt secrets.yml	Encrypt sensitive variable files
ansible-galaxy install role_name	Install a role from Ansible Galaxy
Troubleshooting
"UNREACHABLE" errors: SSH connectivity issue — check host key, credentials, ansible_user, or network/firewall access.
Task fails only sometimes: often a race condition or a shell/command task depending on prior state — check idempotency and add changed_when/failed_when conditions.
Handler didn't run: handlers only fire if a task actually reports "changed" — verify the notifying task's status, and remember handlers run at the end of the play, not immediately.
Variable not found: check precedence — a lower-priority variable definition may be silently overridden elsewhere.
Permission denied: missing become: true for tasks that need root, or the SSH user lacks sudo rights.
YAML indentation errors: Ansible YAML is whitespace-sensitive; a common cause of "playbook failed to parse" errors is mixing tabs and spaces.
Slow runs across many hosts: increase forks in ansible.cfg for more parallelism, or use strategy: free instead of the default linear strategy.