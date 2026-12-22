/**
 * Refuse to start on a Node.js release Clay does not support, with a message
 * that says how to fix it. Both `clay` and `clay-mcp` run this first, before
 * any dependency loads, so it must stay plain CommonJS that old Node parses.
 *
 * Keep MIN_MAJOR in step with "engines.node" in package.json.
 */
var MIN_MAJOR = 20;

function checkNodeVersion(command) {
  var version = process.versions.node;
  var major = parseInt(version.split('.')[0], 10);
  if (major >= MIN_MAJOR) return true;

  var lines = [
    '',
    command + ' needs Node.js ' + MIN_MAJOR + ' or newer.',
    'It was started with Node.js v' + version + ' (' + process.execPath + ').',
    '',
    'To fix it, switch to a newer Node.js and install clay-generator again there,',
    'because globally installed packages belong to one Node.js installation.',
    '',
    'With nvm (https://github.com/nvm-sh/nvm):',
    '  nvm install 22',
    '  nvm alias default 22',
    '  npm install -g clay-generator',
    '',
    'Without nvm: install Node.js 22 from https://nodejs.org or your package',
    'manager, then run: npm install -g clay-generator',
    '',
  ];
  if (command === 'clay-mcp') {
    lines.push(
      'Restart your MCP client afterwards. It starts clay-mcp with the first `node`',
      'on its PATH, which with nvm is the default alias set above.',
      ''
    );
  }
  process.stderr.write(lines.join('\n') + '\n');
  return false;
}

module.exports = { checkNodeVersion: checkNodeVersion, MIN_MAJOR: MIN_MAJOR };

if (require.main === module) {
  process.exit(checkNodeVersion(process.argv[2] || 'clay') ? 0 : 1);
}
