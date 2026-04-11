#!/usr/bin/env python3
"""
Booker services deployment runner.

This script is the canonical deployment entrypoint for the full stack,
including the booker-client image build and SSL runtime wiring.
"""

import argparse
import subprocess
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
CLIENT_ROOT = PROJECT_ROOT.parent / "booker-client"
COMPOSE_FILE = PROJECT_ROOT / "docker-compose.yml"


def _fail(message: str) -> int:
    print(f"[deploy] {message}", file=sys.stderr)
    return 1


def _detect_compose_base_cmd() -> list[str]:
    """Returns the compose command base as argv list."""
    candidates = (["docker", "compose"], ["docker-compose"])

    for base_cmd in candidates:
        try:
            subprocess.run(
                [*base_cmd, "version"],
                check=True,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
            )
            return list(base_cmd)
        except (subprocess.CalledProcessError, FileNotFoundError):
            continue

    raise RuntimeError(
        "Docker Compose was not found. Install Docker Desktop (compose plugin) "
        "or docker-compose."
    )


def _preflight_checks() -> None:
    if not COMPOSE_FILE.is_file():
        raise RuntimeError(f"Missing compose file: {COMPOSE_FILE}")

    # The services repository deploys the client from the sibling directory.
    client_dockerfile = CLIENT_ROOT / "Dockerfile"
    if not client_dockerfile.is_file():
        raise RuntimeError(
            "Missing booker-client Dockerfile at sibling path. "
            "Expected layout: <parent>/booker-services and <parent>/booker-client"
        )


def _run_compose(extra_args: list[str]) -> int:
    compose_base = _detect_compose_base_cmd()
    cmd = [*compose_base, "-f", str(COMPOSE_FILE), *extra_args]
    print("[deploy] Running:", " ".join(cmd))
    completed = subprocess.run(cmd, cwd=PROJECT_ROOT)
    return completed.returncode


def main() -> int:
    parser = argparse.ArgumentParser(description="Booker full-stack deployment runner")
    parser.add_argument("command", choices=["up", "down", "logs"], help="Compose action")
    parser.add_argument(
        "--detached",
        action="store_true",
        help="Run in detached mode (applies to 'up')",
    )
    args = parser.parse_args()

    try:
        _preflight_checks()
    except RuntimeError as exc:
        return _fail(str(exc))

    try:
        if args.command == "up":
            compose_args = ["up", "--build"]
            if args.detached:
                compose_args.append("-d")
            return _run_compose(compose_args)

        if args.command == "down":
            return _run_compose(["down", "--remove-orphans"])

        return _run_compose(["logs", "-f"])
    except RuntimeError as exc:
        return _fail(str(exc))


if __name__ == "__main__":
    sys.exit(main())
