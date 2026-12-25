#!/bin/sh
# All files share one name space: put together they must still be valid.
cd "$(dirname "$0")/../app/js" && for f in $(grep -o 'js/[a-z0-9]*\.js' ../index.html | sed 's/js\///' | grep -v sounds); do cat $f; echo; done > /tmp/all.js && node --check /tmp/all.js && echo names ok
# the functions of main.js must not have the name of a const in another file: the browser stops there, node does not
for n in $(grep -oE "^(async )?function [A-Za-z0-9_]+" main.js | awk '{print $NF}'); do grep -lE "^const $n *=|^let $n *=" $(ls *.js | grep -v 'main\|voices\|sounds') && echo "name used two times: $n" && exit 1; done; echo main ok
