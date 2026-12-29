const { root, shared } = require('../../twake-ui-local')

// Makes the files of the local twake-ui use the shared libraries of this app
module.exports = (request, options) => {
  const isShared = shared.some(
    name => request === name || request.startsWith(`${name}/`)
  )
  return options.defaultResolver(
    request,
    isShared && options.basedir.startsWith(root)
      ? { ...options, basedir: options.rootDir }
      : options
  )
}
