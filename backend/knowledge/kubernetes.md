Kubernetes
Architecture Overview

Kubernetes (K8s) orchestrates containers across a cluster of machines. A cluster has two kinds of nodes:

Control plane: makes cluster-wide decisions. Components: kube-apiserver (the front door — all kubectl commands talk to it), etcd (key-value store holding cluster state), kube-scheduler (assigns pods to nodes), kube-controller-manager (runs control loops that reconcile desired vs actual state).
Worker nodes: run application workloads. Components: kubelet (agent that starts/stops containers per instructions from the API server), kube-proxy (manages network rules for Services), and a container runtime (containerd, CRI-O).

Kubernetes is fundamentally declarative: you describe the desired state in YAML, and controllers continuously reconcile the actual cluster state to match it.

Pods

A Pod is the smallest deployable unit — one or more containers that share networking (same IP, localhost between them) and storage volumes. Most pods run a single container; multi-container pods are used for sidecars (e.g., a log shipper next to an app).

Pods are ephemeral and not self-healing on their own — if a pod dies, it's gone unless something else (a Deployment) recreates it.

ReplicaSets and Deployments
A ReplicaSet ensures a specified number of identical pod replicas are running at all times.
A Deployment manages ReplicaSets and adds rolling updates and rollback. You almost always create Deployments, not ReplicaSets directly.
yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  template:
    metadata:
      labels: { app: web }
    spec:
      containers:
        - name: web
          image: myapp:1.2.0
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits: { cpu: "500m", memory: "256Mi" }

Rolling update: kubectl set image deployment/web web=myapp:1.3.0 — Kubernetes replaces pods gradually, keeping the app available. Rollback with kubectl rollout undo deployment/web.

Services

Pods get new IPs whenever they're recreated, so Services provide a stable virtual IP and DNS name in front of a set of pods (selected by label).

ClusterIP (default): reachable only inside the cluster.
NodePort: exposes a port on every node's IP.
LoadBalancer: provisions an external cloud load balancer (in supported environments).
yaml
apiVersion: v1
kind: Service
metadata: { name: web }
spec:
  selector: { app: web }
  ports: [{ port: 80, targetPort: 8080 }]
  type: ClusterIP
ConfigMaps and Secrets
ConfigMap: non-sensitive configuration as key-value pairs, injected as env vars or mounted files.
Secret: same idea for sensitive data (base64-encoded, not encrypted by default — rely on RBAC and encryption-at-rest for real protection).
bash
kubectl create configmap app-config --from-literal=LOG_LEVEL=info
kubectl create secret generic db-secret --from-literal=DB_PASS=s3cr3t
Namespaces

Namespaces partition a cluster into virtual sub-clusters for organizing resources (e.g., dev, staging, prod) and applying quotas/RBAC per team. Resource names must be unique only within a namespace.

Volumes and PersistentVolumeClaims

Container filesystems are ephemeral, like Docker. Kubernetes storage abstractions:

Volume: tied to a pod's lifecycle.
PersistentVolume (PV): cluster-wide storage resource, provisioned by an admin or dynamically via a StorageClass.
PersistentVolumeClaim (PVC): a pod's request for storage; Kubernetes binds it to a matching PV.
yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata: { name: data-pvc }
spec:
  accessModes: [ReadWriteOnce]
  resources: { requests: { storage: 5Gi } }
Ingress

An Ingress routes external HTTP(S) traffic to internal Services based on host/path rules, typically backed by an ingress controller (NGINX, Traefik). It's the standard way to expose multiple services under one external IP with TLS termination, instead of provisioning a LoadBalancer per service.

kubectl Commands
Command	Purpose
kubectl get pods -o wide	List pods with node/IP info
kubectl describe pod <name>	Detailed status and events
kubectl logs <pod> -c <container>	View logs (add -f to follow)
kubectl exec -it <pod> -- sh	Shell into a container
kubectl apply -f file.yaml	Create/update resources declaratively
kubectl delete -f file.yaml	Remove resources
kubectl get events --sort-by=.lastTimestamp	Recent cluster events
kubectl rollout status deployment/web	Watch a rollout
kubectl scale deployment/web --replicas=5	Manually scale
kubectl top pods	Resource usage (needs metrics-server)
Troubleshooting
CrashLoopBackOff: the container keeps crashing. Check kubectl logs (and --previous for the last crash) — usually a misconfiguration or missing dependency.
ImagePullBackOff: wrong image name/tag, private registry without imagePullSecrets, or registry unreachable.
Pending pod: no node has enough resources, or a PVC can't bind — check kubectl describe pod events.
Service not reachable: label selectors on the Service don't match pod labels — the most common Service misconfiguration.
OOMKilled: container exceeded its memory limit — raise the limit or fix a memory leak.
Readiness probe failing: pod is marked unready and removed from Service endpoints — check the app's health endpoint and probe timing (initialDelaySeconds).