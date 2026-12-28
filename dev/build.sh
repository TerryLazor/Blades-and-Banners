#!/bin/sh
cd /home/claude/rpg4/src
{ cat head.html oldcss.html newcss.html shell.html; echo '<script>'; echo '{'; cat data.js core.js battle.js game.js ui.js main.js; echo '}'; echo '</script>'; echo '</body>'; echo '</html>'; } > /home/claude/rpg4/index.html
