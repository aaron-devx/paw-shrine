#!/bin/sh
# All files share one name space: put together they must still be valid.
cd "$(dirname "$0")/../app/js" && for f in $(grep -o 'js/[a-z0-9]*\.js' ../index.html | sed 's/js\///' | grep -v sounds); do cat $f; echo; done > /tmp/all.js && node --check /tmp/all.js && echo names ok
