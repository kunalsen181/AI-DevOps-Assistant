CI/CD
Concepts

Continuous Integration (CI): developers merge code changes frequently, and each merge automatically triggers a build and test run — catching integration problems early instead of at release time.

Continuous Delivery: every change that passes CI is automatically prepared for release (build artifact ready to deploy), but a human still approves the actual production deployment.

Continuous Deployment: goes one step further — every passing change is deployed to production automatically, with no manual gate.

Git Workflow

CI/CD is triggered by Git events (push, pull request, tag). Common branching approaches:

Trunk-based development: short-lived feature branches merged into main frequently, often behind feature flags. Favors CI simplicity and fast feedback.
GitFlow: long-lived develop/release/main branches — more structure, more overhead, less common in fast-moving teams now.

A typical pipeline trigger: push to a feature branch → run tests; merge to main → build, test, and deploy to staging; tag a release → deploy to production.

Pipeline Stages

A typical pipeline has sequential stages, each gating the next:

Lint/static analysis — fast, cheap checks (formatting, style, security scanning).
Build — compile code or build a container image.
Test — unit tests, then integration tests, then possibly end-to-end tests.
Package/Artifact — produce a versioned, immutable build output (jar, container image, zip).
Deploy — push the artifact to an environment (dev → staging → prod).

Fail fast: cheaper/faster checks (lint) run before expensive ones (end-to-end tests) so failures are caught early with less wasted compute time.

Artifacts

An artifact is the immutable, versioned output of a build (e.g., a Docker image tagged with a commit SHA, a compiled binary, a .jar). The same artifact that passed tests in staging should be the exact one promoted to production — never rebuild between environments, since that risks "it passed in staging but the prod build is different."

Artifact repositories: Docker registries (Docker Hub, ECR, GCR), package registries (Artifactory, Nexus, npm registry).

Docker Builds in CI
yaml
# Example: build & push in a CI step
docker build -t myrepo/app:${GIT_SHA} .
docker push myrepo/app:${GIT_SHA}

Tag images with something traceable (commit SHA, semantic version) — never rely solely on latest in production, since it makes rollbacks and audits ambiguous.

Deployment Strategies
Rolling update: replace instances gradually (Kubernetes Deployment default) — zero downtime but a mix of old/new versions briefly coexist.
Blue-green: run two full environments; switch traffic all at once — instant rollback by switching back, at the cost of double infrastructure.
Canary: send a small percentage of traffic to the new version first, expand gradually if healthy — reduces blast radius of a bad release.
Jenkins vs GitHub Actions (Concepts)
Jenkins: self-hosted automation server; pipelines defined in a Jenkinsfile (Groovy-based). Highly extensible via plugins, but requires infrastructure to run and maintain.
GitHub Actions: pipelines defined in YAML under .github/workflows/, triggered by repo events, running on GitHub-hosted or self-hosted runners. Lower operational overhead since GitHub manages the infrastructure.

Example GitHub Actions workflow:

yaml
name: CI
on: [push]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
      - run: docker build -t app:${{ github.sha }} .

Both share the same underlying concepts: jobs, steps, triggers, and runners/agents (the machines that execute the pipeline).

Environment Variables and Secrets
Non-sensitive config (API URLs, feature flags) can be plain environment variables set per pipeline/environment.
Sensitive values (API keys, DB passwords) must go in the CI system's secrets store (GitHub Secrets, Jenkins Credentials), never committed to the repo or printed in logs.
Scope secrets narrowly — production deployment secrets shouldn't be exposed to a pull-request build from a fork.
Common Pipeline Failures
Flaky tests: intermittent failures unrelated to the actual change — undermine trust in the pipeline; isolate and fix rather than re-running until green.
Environment drift: pipeline passes but deployment fails because staging/production configuration differs from what was tested.
Secret not available in the right scope: a job that needs a secret fails silently or gets an empty variable because it wasn't shared with that job/environment.
Cache poisoning: a stale dependency cache causes inconsistent build results — clear/version the cache key when dependencies change.
Long build times: usually from lack of caching (dependencies, Docker layers) or running tests serially instead of in parallel.
Best Practices
Keep pipelines fast — slow feedback loops discourage frequent commits.
Make builds reproducible: pin dependency and base image versions.
Fail the pipeline on any broken stage — never let broken builds merge or deploy.
Store pipeline configuration as code, versioned alongside the application.
Treat one immutable artifact as the single source of truth across all environments.