// Runs the content-definitions CLI with the OIDC client credentials taken from
// CMS_CLI_CLIENT_ID / CMS_CLI_CLIENT_SECRET. The CLI is spawned without a shell,
// so the values reach it verbatim on every OS (no word splitting, no %VAR%/$VAR quirks).
// Usage: node scripts/content-definitions.js <push|pull> <content-definitions args...>
const { spawnSync } = require('child_process');

const clientId = process.env.CMS_CLI_CLIENT_ID;
const clientSecret = process.env.CMS_CLI_CLIENT_SECRET;

if (!clientId?.trim() || !clientSecret?.trim()) {
  console.error(
    'CMS_CLI_CLIENT_ID and CMS_CLI_CLIENT_SECRET must both be set in the environment ' +
      '(see "Content Definitions CLI client" in the backend README).'
  );
  process.exit(1);
}

const cli = require.resolve('@episerver/content-definitions/bin/cli.mjs');
const result = spawnSync(
  process.execPath,
  [cli, ...process.argv.slice(2), `--client-id=${clientId}`, `--client-secret=${clientSecret}`],
  { stdio: 'inherit' }
);

if (result.error) {
  console.error(result.error.message);
}
process.exit(result.status ?? 1);
