#!/usr/bin/env sh

# Vercel Ignored Build Step for one workspace of this monorepo.
#
# Vercel reads the exit code backwards from the usual convention:
#   exit 0 -> skip the build   |   any other code -> run the build
#
# `turbo query affected --exit-code` already answers in that same shape
# (1 when the package is affected, 0 when it is not), so the codes line up
# without inverting anything. It replaces `turbo-ignore`, deprecated by
# Vercel in favour of this command.
#
# Usage (from the repo root): sh scripts/skip-unaffected-build.sh nino-manager
#
# Optional second argument: the workspace folder. When given, only changes
# inside that folder trigger a build; changes to shared packages (@nino/ds,
# @nino/lib, ...) are left for the next deploy of the app itself. Used by
# landing and backoffice, which rarely change and do not need every DS edit.
#   sh scripts/skip-unaffected-build.sh nino-landing apps/landing

set -u

package="${1:-}"
own_dir="${2:-}"

if [ -z "$package" ]; then
  echo "usage: skip-unaffected-build.sh <workspace-name>" >&2
  exit 1
fi

# Only develop and main are deployed. Every other branch would add a Preview
# build per project on top of the Production one, and a Preview has no
# comparable previous deployment, so it builds even when nothing changed.
case "${VERCEL_GIT_COMMIT_REF:-}" in
  develop|main) ;;
  *)
    echo "Branch '${VERCEL_GIT_COMMIT_REF:-unknown}' is not deployed — skipping $package."
    exit 0
    ;;
esac

# SHA of the last successful deployment of THIS project — Vercel only exposes
# it when an Ignored Build Step is configured, which is exactly this script.
base="${VERCEL_GIT_PREVIOUS_SHA:-}"

if [ -z "$base" ]; then
  echo "No previous successful deployment to compare against — building $package."
  exit 1
fi

# Vercel clones shallow, so a base older than the clone depth is missing here.
# Deepening is best-effort: never skip a build over a diff we could not read.
if ! git cat-file -e "$base^{commit}" 2>/dev/null; then
  git fetch --no-tags --depth=100 origin "$base" 2>/dev/null ||
    git fetch --no-tags --unshallow 2>/dev/null ||
    true
fi

if ! git cat-file -e "$base^{commit}" 2>/dev/null; then
  echo "Base commit $base is not in this clone — building $package."
  exit 1
fi

if [ -n "$own_dir" ]; then
  if git diff --quiet "$base" HEAD -- "$own_dir"; then
    echo "$own_dir is unchanged since $base — skipping $package."
    exit 0
  fi
  echo "$own_dir changed since $base — building $package."
  exit 1
fi

# The Ignored Build Step runs before the install step, so node_modules may not
# exist yet; npx downloads turbo in that case.
if [ -x ./node_modules/.bin/turbo ]; then
  turbo=./node_modules/.bin/turbo
else
  turbo="npx --yes turbo@^2.5.4"
fi

$turbo query affected --base="$base" --packages "$package" --exit-code
status=$?

case "$status" in
  0)
    echo "$package is unaffected by $base..HEAD — skipping build."
    exit 0
    ;;
  1)
    echo "$package is affected by $base..HEAD — building."
    exit 1
    ;;
  *)
    echo "turbo query failed with exit $status — building $package to be safe."
    exit 1
    ;;
esac
