import subprocess

from langchain_core.tools import tool

@tool
def get_pods(namespace: str = "default"):
    """Get Kubernetes pods in a specific namespace."""

    result = subprocess.run(
        ["kubectl", "get", "pods", "-n", namespace],
        capture_output=True,
        text=True,
    )

    return result.stdout

@tool
def get_deployments(namespace: str = "default"):
    """Get Kubernetes deployments in a specific namespace."""

    result = subprocess.run(
        ["kubectl", "get", "deployments", "-n", namespace],
        capture_output=True,
        text=True,
    )

    return result.stdout