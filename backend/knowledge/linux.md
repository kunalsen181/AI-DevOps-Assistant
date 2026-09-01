Linux for DevOps
Filesystem Hierarchy

Linux uses a single-rooted tree (/), unlike drive letters in Windows.

Path	Purpose
/etc	System-wide configuration files
/var	Variable data: logs (/var/log), caches, spool files
/home	User home directories
/usr	Installed application binaries and libraries
/tmp	Temporary files, often cleared on reboot
/opt	Optional/third-party software
/proc, /sys	Virtual filesystems exposing kernel/process info
Permissions

Every file has an owner, a group, and permission bits for owner/group/others: read (4), write (2), execute (1).

bash
chmod 755 script.sh     # rwxr-xr-x
chmod u+x script.sh     # add execute for owner
chown user:group file   # change owner and group

ls -l shows permissions as -rwxr-xr-x. The leading character indicates type (- file, d directory, l symlink).

Common mistake: chmod 777 on production files — grants write access to everyone, a security risk. Use the minimum permission needed.

Users and Groups
bash
useradd -m -s /bin/bash deploy   # create user with home dir and shell
usermod -aG docker deploy       # add user to the docker group
passwd deploy                   # set password
groups deploy                   # list a user's groups

/etc/passwd lists users; /etc/shadow holds hashed passwords; /etc/group lists groups.

Processes
bash
ps aux              # list all processes
ps aux | grep nginx # filter processes
top / htop          # live resource usage per process
kill -15 <pid>      # graceful termination (SIGTERM)
kill -9 <pid>       # force kill (SIGKILL) — last resort
pgrep -f pattern     # find PIDs by name/pattern

SIGTERM allows a process to clean up; SIGKILL cannot be caught or ignored. Always try SIGTERM first.

Services (systemd)

Most modern distros use systemd to manage services.

bash
systemctl status nginx
systemctl start|stop|restart nginx
systemctl enable nginx     # start automatically on boot
systemctl disable nginx
journalctl -u nginx -f     # follow logs for a unit
journalctl -u nginx --since "10 min ago"
Networking Commands
bash
ip addr show          # list interfaces and IPs (modern)
ifconfig               # legacy equivalent
ss -tulnp               # list listening ports and owning processes (modern netstat)
netstat -tulnp          # legacy equivalent
curl -I https://host    # fetch HTTP headers only
ping host                # test reachability
traceroute host          # trace network path
dig domain.com            # DNS lookup
nslookup domain.com       # simpler DNS lookup
Package Management
Distro family	Tool	Example
Debian/Ubuntu	apt	apt update && apt install nginx
RHEL/CentOS/Fedora	yum / dnf	dnf install nginx
Alpine	apk	apk add curl

Always run an update of the package index (apt update) before installing, or you may install a stale/unavailable version.

Disk, Memory, CPU
bash
df -h            # disk usage per filesystem
du -sh /var/log   # size of a directory
free -h           # memory usage
lscpu             # CPU info
uptime             # load average (1/5/15 min)
iostat -x 1        # disk I/O stats (needs sysstat)

A load average higher than the number of CPU cores generally means the system is CPU-saturated.

SSH
bash
ssh user@host                      # connect
ssh -i key.pem user@host           # connect with a specific key
scp file.txt user@host:/path/      # copy a file to remote
ssh-keygen -t ed25519               # generate a modern keypair
ssh-copy-id user@host               # install your public key on a remote host

Config shortcuts go in ~/.ssh/config:

Host prod
  HostName 10.0.0.5
  User deploy
  IdentityFile ~/.ssh/prod_key
Logs
/var/log/syslog or /var/log/messages — general system log
/var/log/auth.log — authentication attempts (SSH logins, sudo)
journalctl — systemd's centralized log query tool
tail -f /var/log/app.log — follow a log file live
grep -i error /var/log/app.log — search logs for a pattern
Common Troubleshooting
"Permission denied": check file permissions/ownership, or whether the command needs sudo.
"Address already in use": another process is bound to that port — find it with ss -tulnp | grep <port> and stop it or choose a different port.
Disk full: df -h to find the filesystem, then du -sh /* narrowing down to find large directories; check log rotation is configured (logrotate).
High load, slow system: top/htop to spot the offending process; check iostat for disk bottlenecks and free -h for memory pressure/swapping.
Service won't start: systemctl status <service> for the immediate error, then journalctl -u <service> -e for full context.
Zombie/defunct processes: usually harmless remnants waiting on a parent to reap them; persistent large numbers indicate a bug in the parent process.