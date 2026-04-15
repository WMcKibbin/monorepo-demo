// @monorepo-demo/package1
module.exports = {
  name: 'package1',
  greet: () => 'Hello from package1',
  version: () => require('./package.json').version,
};
