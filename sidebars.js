/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  userGuide: ['user-guide/auto-match'],
  selfHosting: [
    'self-hosting/getting-started',
    'self-hosting/nightly-builds',
    {
      type: 'html',
      value: '<h2>Common configurations</h2>',
      className: 'docs-sidebar-section',
      defaultStyle: false,
    },
    'self-hosting/instance-url',
    'self-hosting/email',
    'self-hosting/update-checks',
    'self-hosting/closing-registration',
    {
      type: 'html',
      value: '<h2>Advanced configurations</h2>',
      className: 'docs-sidebar-section',
      defaultStyle: false,
    },
    'self-hosting/signing-keys',
    'self-hosting/single-sign-on',
    'self-hosting/encryption-keys',
    'self-hosting/database-role-passwords',
    'self-hosting/blocking-abuse',
    'self-hosting/maintenance-notice',
    'self-hosting/export-size',
    {
      type: 'html',
      value: '<h2>Reference</h2>',
      className: 'docs-sidebar-section',
      defaultStyle: false,
    },
    'self-hosting/environment-variables',
    'self-hosting/faq',
  ],
};

export default sidebars;
