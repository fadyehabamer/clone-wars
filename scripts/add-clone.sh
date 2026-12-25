#!/bin/sh
# Sets up hosting for a new clone, so that pushing to main deploys it.
#
#   scripts/add-clone.sh <folder> <vercel-project-name>
#   scripts/add-clone.sh spotify spotify-concept
#
# Run it from the top of the repository, after the folder exists and has been pushed once.
# It needs the Vercel CLI, signed in.
set -eu

if [ "$#" -ne 2 ]; then
  echo "usage: scripts/add-clone.sh <folder> <vercel-project-name>" >&2
  exit 1
fi

folder=$1
project=$2

if [ ! -d "$folder" ]; then
  echo "There is no folder called $folder here." >&2
  exit 1
fi

cd "$folder"

# 1. Create the project (or link to it, if it already exists).
vercel link --yes --project "$project"

# 2. Tell Vercel the project lives in this folder, not at the top of the repository.
vercel api "/v9/projects/$project" -X PATCH -F rootDirectory="$folder" > /dev/null
echo "Root directory set to $folder"

# 3. Deploy on every push to main.
vercel git connect --yes

# 4. Skip the build when a push did not touch this folder.
if [ ! -f vercel.json ]; then
  printf '{\n  "$schema": "https://openapi.vercel.sh/vercel.json",\n  "ignoreCommand": "git diff --quiet HEAD^ HEAD -- ."\n}\n' > vercel.json
  echo "Wrote $folder/vercel.json"
fi

echo
echo "Next: add an entry to hub/clones.js and a 1200 x 630 preview to hub/previews/, then commit and push."
echo "If the first deploy fails, check Framework Preset and Root Directory under the project's settings on Vercel."
