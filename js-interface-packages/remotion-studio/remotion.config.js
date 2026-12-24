const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const cliDir = path.dirname(process.argv[1]);
const {Config} = require(require.resolve('@remotion/cli/config', {
  paths: [cliDir, rootDir],
}));

const coreSubmodules = [
  'kernel',
  'runtime',
  'timeline',
  'stage',
  'surfaces',
  'typography',
  'motion',
  'effects',
];

const libsDir = path.resolve(rootDir, 'src/libs');
const libAliases = {};
for (const entry of fs.readdirSync(libsDir, {withFileTypes: true})) {
  if (!entry.isDirectory() || entry.name.startsWith('_')) {
    continue;
  }
  const indexTs = path.join(libsDir, entry.name, 'index.ts');
  if (fs.existsSync(indexTs)) {
    libAliases[`@lib/${entry.name}`] = indexTs;
  }
}

const coreAliases = {
  '@lib/core/katex.css': path.resolve(rootDir, 'src/libs/core/katex.css'),
};
for (const sub of coreSubmodules) {
  coreAliases[`@lib/core/${sub}`] = path.resolve(
    rootDir,
    `src/libs/core/${sub}/index.ts`,
  );
}

const fastPackages = ['calc', 'geo', 'graph', 'stats'];
const fastAliases = {};
for (const pkg of fastPackages) {
  const base = path.resolve(
    rootDir,
    `../../js-compute-packages/fast${pkg}-ver-2/dist`,
  );
  fastAliases[`fast${pkg}$`] = path.join(base, 'index.js');
  fastAliases[`fast${pkg}/ir$`] = path.join(base, 'ir/index.js');
  fastAliases[`fast${pkg}/svg$`] = path.join(base, 'drivers/svg/index.js');
  fastAliases[`fast${pkg}/canvas$`] = path.join(
    base,
    'drivers/canvas/index.js',
  );
  for (const sub of ['themes', 'errors', 'serialization', 'types']) {
    fastAliases[`fast${pkg}/${sub}$`] = path.join(base, `${sub}/index.js`);
  }
}

Config.setVideoImageFormat('png');
Config.setCrf(14);
Config.setScale(2);
Config.setX264Preset('slow');
Config.setPixelFormat('yuv420p');

Config.overrideWebpackConfig((currentConfiguration) => {
  return {
    ...currentConfiguration,
    resolve: {
      ...currentConfiguration.resolve,
      alias: {
        ...(currentConfiguration.resolve?.alias ?? {}),
        ...coreAliases,
        ...libAliases,
        ...fastAliases,
        '@': path.resolve(rootDir, '.'),
      },
    },
  };
});
