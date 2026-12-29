#!/bin/sh
# Single source of the naming rules, used by the git hooks and CI.
# Usage: check-conventions.sh branch <name> | commit <subject>

TYPES="feat|fix|docs|refactor|test|chore|ci"

case "$1" in
  branch) pattern="^($TYPES)/[a-z0-9]+(-[a-z0-9]+)*$" ;;
  commit) pattern="^($TYPES)(\([a-z0-9-]+\))?!?: .+" ;;
  *) echo "usage: $0 branch|commit <value>" >&2; exit 2 ;;
esac

printf '%s\n' "$2" | grep -Eq "$pattern" && exit 0
echo "Invalid $1 name: '$2'. See the Git section in CLAUDE.md." >&2
exit 1
