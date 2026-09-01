Networking Fundamentals
IP Addresses

An IP address uniquely identifies a device on a network.

IPv4: 32-bit address written as four decimal octets, e.g. 192.168.1.10 (range 0–255 each). The address space (~4.3 billion) is effectively exhausted, which is why private ranges and NAT are essential.
IPv6: 128-bit address, e.g. 2001:db8::1, designed to solve IPv4 exhaustion; not covered in depth here since most DevOps troubleshooting still centers on IPv4.
Subnets and CIDR

A network is divided into subnets to organize and isolate traffic. CIDR notation (a.b.c.d/n) specifies an address plus how many leading bits are the fixed network portion — the remaining bits identify hosts within that subnet.

CIDR	Subnet mask	Usable hosts
/24	255.255.255.0	254
/16	255.255.0.0	65,534
/28	255.255.255.240	14

A smaller number after the slash = a bigger network (more hosts); a bigger number = a smaller network (fewer hosts). 10.0.0.0/16 can be split into multiple /24 subnets (10.0.1.0/24, 10.0.2.0/24, ...) for separating tiers (public/private, per-AZ).

Public vs Private IP Addresses

Private ranges are not routable on the public internet and are reused by everyone internally:

10.0.0.0/8
172.16.0.0/12
192.168.0.0/16

Devices with private IPs reach the internet via NAT (see below). A public IP is globally unique and reachable directly from the internet.

DNS (Domain Name System)

DNS translates human-readable names (example.com) into IP addresses. Key record types: A (hostname → IPv4), AAAA (hostname → IPv6), CNAME (alias to another hostname), MX (mail server), TXT (arbitrary text, often used for domain verification or SPF/DKIM).

Resolution flow (simplified): client → recursive resolver (e.g., ISP or 8.8.8.8) → root servers → TLD servers (.com) → the domain's authoritative name server, which returns the record. Results are cached per the record's TTL (time-to-live), which is why DNS changes take time to propagate.

Ports

A port identifies a specific service/process on a host (16-bit number, 0–65535). Combined with an IP address, it forms a socket (10.0.0.5:443). Well-known ports:

Port	Service
22	SSH
80	HTTP
443	HTTPS
53	DNS
3306	MySQL
5432	PostgreSQL
6379	Redis
27017	MongoDB
TCP vs UDP
TCP: connection-oriented, guarantees delivery and order (via handshake, acknowledgments, retransmission). Used where reliability matters — HTTP, SSH, database connections.
UDP: connectionless, no delivery guarantee, lower overhead. Used where speed matters more than perfect reliability — DNS queries, video streaming, VoIP.
HTTP vs HTTPS

HTTP is a plaintext application-layer protocol for requests/responses (methods: GET, POST, PUT, DELETE, etc.; status codes: 2xx success, 3xx redirect, 4xx client error, 5xx server error). HTTPS is HTTP over TLS — it encrypts traffic and verifies the server's identity via a certificate, protecting against eavesdropping and tampering.

Routing

A router forwards packets between networks based on destination IP, using a routing table (a list of "to reach network X, send via gateway Y"). The default route (0.0.0.0/0) catches traffic not matched by any more specific route and sends it to the default gateway — typically the path to the internet.

NAT (Network Address Translation)

NAT rewrites private IP addresses to a shared public IP (and back for responses), allowing many devices with private addresses to share one public IP for outbound internet access. This is how a home router, or a cloud NAT Gateway for a private subnet, lets internal machines reach the internet without each needing a public IP.

Firewalls and Security Groups

A firewall filters traffic based on rules (source/destination IP, port, protocol). Stateless firewalls (traditional Network ACLs) evaluate every packet independently and need explicit rules for both directions. Stateful firewalls (cloud Security Groups) track connections — an allowed inbound request automatically permits its response out. Default-deny is the standard secure posture: block everything, then explicitly allow only the needed traffic.

Common Linux Networking Commands
bash
ip addr show            # list interfaces and assigned IPs
ip route show            # view the routing table
ss -tulnp                 # list listening ports and owning processes
curl -v https://host       # verbose HTTP request, useful for debugging headers/TLS
ping host                  # basic reachability test (ICMP)
traceroute host             # show the path packets take, hop by hop
dig +short host               # quick DNS resolution
nc -zv host port               # test whether a specific port is open
Troubleshooting
"Connection refused": nothing is listening on that port on the target host — check the service is running and bound to the right interface (0.0.0.0 vs 127.0.0.1).
"Connection timed out": a firewall/security group is silently dropping traffic, or a routing issue means packets never arrive — timeouts usually mean network-level blocking, refused usually means the app itself isn't listening.
DNS not resolving: check the record exists (dig), whether a stale cached result is being served (check TTL), or whether the resolver configured on the client is reachable.
Works via IP but not via domain name: DNS issue, not a network/firewall issue — isolate by testing with curl -v https://<ip> and comparing.
Intermittent connectivity: often points to a load balancer routing to an unhealthy instance, or asymmetric routing/MTU issues — check health checks and packet loss with ping/mtr.
App binds to localhost only: a very common misconfiguration — if a service listens on 127.0.0.1 instead of 0.0.0.0, it's unreachable from other hosts even though it works locally.