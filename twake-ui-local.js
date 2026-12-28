// Temporary: the widget components of twake-mui are not published yet, so they
// are taken from a local checkout of twake-ui, built with `npm run build` in
// packages/twake-mui. Remove once @linagora/twake-mui ships them.
const path = require("path");

const root =
  process.env.TWAKE_UI_PATH ||
  path.resolve(__dirname, "../twake-ui-with-agent/twake-ui");

// Libraries that must stay the ones of this app: twake-ui has its own copies,
// and a second React or theme context would break
const shared = [
  "react",
  "react-dom",
  "@mui/material",
  "@mui/lab",
  "@mui/utils",
  "@emotion/react",
  "@emotion/styled",
  "twake-i18n",
];

module.exports = {
  root,
  shared,
  aliases: {
    "@linagora/twake-mui$": path.join(root, "packages/twake-mui/dist/index.js"),
    // For the icons the widgets need
    "@linagora/twake-icons$": path.join(
      root,
      "packages/twake-icons/dist/index.js",
    ),
  },
};
