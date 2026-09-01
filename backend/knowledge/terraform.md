Terraform
Infrastructure as Code (IaC)

Terraform lets you define cloud infrastructure (servers, networks, databases, DNS records) as declarative configuration files instead of clicking through a console or running ad-hoc scripts. Benefits:

Repeatability: the same config produces the same infrastructure every time.
Version control: infrastructure changes are reviewed like code (PRs, diffs).
Drift detection: Terraform compares real infrastructure against your config and reports differences.

Terraform is declarative: you describe the desired end state, and Terraform figures out the steps (create, update, destroy) to get there.

Providers

A provider is a plugin that lets Terraform talk to a specific API (AWS, Azure, GCP, Kubernetes, GitHub, Cloudflare, etc.).

hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = "us-east-1"
}
Resources

A resource block declares a piece of infrastructure to manage.

hcl
resource "aws_instance" "web" {
  ami           = "ami-0abcd1234"
  instance_type = "t3.micro"
  tags = { Name = "web-server" }
}

Reference: <resource_type>.<local_name>.<attribute>, e.g. aws_instance.web.id.

Variables and Outputs

Variables parameterize configuration so it can be reused across environments:

hcl
variable "instance_type" {
  type    = string
  default = "t3.micro"
}

resource "aws_instance" "web" {
  instance_type = var.instance_type
}

Pass values via -var, a .tfvars file, or environment variables (TF_VAR_instance_type).

Outputs expose values after apply (useful for chaining modules or displaying info):

hcl
output "instance_ip" {
  value = aws_instance.web.public_ip
}
State

Terraform records the mapping between your config and real-world resources in a state file (terraform.tfstate). State is how Terraform knows what it manages and computes diffs on the next plan.

Never edit .tfstate by hand.
For teams, store state remotely (S3 + DynamoDB lock table, Terraform Cloud, etc.) instead of locally, so multiple people don't overwrite each other's state and to enable locking.
hcl
terraform {
  backend "s3" {
    bucket         = "my-tf-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "tf-locks"
  }
}
Modules

A module is a reusable, self-contained group of resources with its own inputs (variables) and outputs — essentially a function for infrastructure. The root configuration is itself a module; you can call others:

hcl
module "vpc" {
  source     = "./modules/vpc"
  cidr_block = "10.0.0.0/16"
}

Modules promote DRY infrastructure (one VPC module reused across dev/staging/prod with different variables).

Core Workflow
Command	Purpose
terraform init	Download providers/modules, set up backend
terraform validate	Check syntax and internal consistency
terraform plan	Show what would change, without applying
terraform apply	Apply the plan (creates/updates/destroys resources)
terraform destroy	Tear down everything managed by this config
terraform fmt	Auto-format .tf files
terraform state list	List resources tracked in state
terraform state show <resource>	Inspect one resource's state
terraform import <addr> <id>	Bring existing infrastructure under management
terraform taint <addr>	Force a resource to be recreated on next apply

Always run plan before apply and read the diff — + create, - destroy, ~ update in place, -/+ destroy-and-recreate (important: this can cause downtime or data loss for stateful resources).

Common Problems
State drift: someone changed infrastructure outside Terraform (console click, manual CLI). Next plan will show unexpected diffs — reconcile by importing the change or reverting it manually.
State lock stuck: a crashed process left a lock in DynamoDB/backend. Use terraform force-unlock <lock-id> only after confirming no other apply is actually running.
Sensitive values in state: state files can contain secrets in plain text — restrict access and enable encryption on the backend.
Destroy-and-recreate surprises: changing an immutable attribute (e.g., AMI ID on some resources) forces replacement — check the plan output for -/+ before applying to production.
Hardcoded values instead of variables: makes modules non-reusable and environments inconsistent — always parameterize environment-specific values.
Not pinning provider/module versions: an unpinned provider can introduce breaking changes on init — always set version constraints.