AWS Fundamentals
Core Concepts

AWS resources live in Regions (geographic areas, e.g., us-east-1) subdivided into Availability Zones (AZs) — physically separate data centers within a region. Spreading resources across AZs protects against a single data-center failure.

EC2 (Elastic Compute Cloud)

EC2 provides virtual machines ("instances"). Key choices when launching one:

AMI (Amazon Machine Image): the OS/software template.
Instance type: size/family, e.g. t3.micro (burstable, low-cost) vs m5.large (general purpose) vs c5.xlarge (compute-optimized).
Key pair: SSH public key installed for login access.
Security group: instance-level virtual firewall (see below).
bash
aws ec2 run-instances --image-id ami-0abcd1234 --instance-type t3.micro \
  --key-name my-key --security-group-ids sg-0123456
aws ec2 describe-instances --instance-ids i-0123456789abcdef0
aws ec2 stop-instances --instance-ids i-0123456789abcdef0
VPC (Virtual Private Cloud)

A VPC is an isolated virtual network within a region where you launch resources. You define its IP range as a CIDR block (e.g., 10.0.0.0/16).

Subnets

A VPC is divided into subnets, each pinned to a single AZ:

Public subnet: has a route to an Internet Gateway — instances can have public IPs and reach the internet directly.
Private subnet: no direct route to the internet — used for databases and internal services, reaching the internet (if needed) via a NAT Gateway.

Typical pattern: public subnets for load balancers/bastion hosts, private subnets for application servers and databases.

Route Tables

A route table controls where traffic from a subnet is directed. A public subnet's route table has an entry sending 0.0.0.0/0 (all non-local traffic) to the Internet Gateway; a private subnet instead routes 0.0.0.0/0 to a NAT Gateway.

Internet Gateway (IGW)

Attached to a VPC to allow resources in public subnets to communicate directly with the internet, both inbound and outbound.

Security Groups

A Security Group is a stateful, instance-level firewall — you define allowed inbound/outbound rules (protocol, port, source/destination). Stateful means a response to an allowed inbound request is automatically allowed out, without needing a matching outbound rule.

bash
aws ec2 authorize-security-group-ingress --group-id sg-0123456 \
  --protocol tcp --port 22 --cidr 203.0.113.0/24

Common mistake: opening port 22 (SSH) or a database port to 0.0.0.0/0 (the entire internet) — always restrict to known IP ranges or a bastion host.

Contrast with Network ACLs, which are stateless, subnet-level firewalls that evaluate rules in numbered order and require explicit rules for both directions.

IAM (Identity and Access Management)

IAM controls who can do what in an AWS account.

Users: individual identities (people or services).
Groups: collections of users sharing permissions.
Roles: temporary identities assumed by services (e.g., an EC2 instance or Lambda function) or users — the recommended way to grant permissions to compute resources instead of embedding long-lived credentials.
Policies: JSON documents defining allowed/denied actions on specific resources.
json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::my-bucket/*"
    }
  ]
}

Principle of least privilege: grant only the specific actions/resources needed, nothing broader.

EBS (Elastic Block Store)

EBS provides persistent block storage volumes attached to EC2 instances — like a virtual hard drive. Data on an EBS volume survives instance stop/start (unlike the local "instance store," which is wiped). Snapshots back up EBS volumes to S3 for durability and enable creating new volumes from a point-in-time copy.

Load Balancers

Distribute traffic across multiple instances/targets for availability and scaling.

Application Load Balancer (ALB): Layer 7 (HTTP/HTTPS), supports path/host-based routing.
Network Load Balancer (NLB): Layer 4 (TCP/UDP), ultra-low latency, static IPs.

A load balancer also performs health checks and stops routing traffic to unhealthy targets.

AWS CLI Basics
bash
aws configure                       # set access key, secret, region
aws s3 ls                           # list buckets
aws s3 cp file.txt s3://bucket/     # upload a file
aws sts get-caller-identity         # verify which identity you're using

Credentials resolve in order: environment variables → ~/.aws/credentials profile → IAM role attached to the compute resource (preferred in production, since it avoids storing static keys).

Common Troubleshooting
EC2 unreachable via SSH: check the security group allows port 22 from your IP, the subnet route table has an IGW route, and the instance has a public IP.
"Access Denied" on an API call: the IAM policy attached to the user/role doesn't grant that action/resource — check the policy JSON, not just group membership.
Instance has no internet access: it's in a private subnet with no NAT Gateway, or the route table lacks a default route.
Load balancer marks all targets unhealthy: the health check path/port doesn't match what the app actually serves, or the security group doesn't allow traffic from the load balancer.
S3 access denied despite a permissive IAM policy: check the bucket policy and "Block Public Access" settings too — both bucket policy and IAM policy must allow the action.