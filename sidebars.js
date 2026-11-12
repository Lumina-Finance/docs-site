/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  userGuide: [
    {
      type: 'category',
      label: 'Bank sync',
      link: {type: 'doc', id: 'user-guide/bank-sync/index'},
      collapsed: false,
      items: [
        'user-guide/bank-sync/connecting-and-linking',
        'user-guide/bank-sync/reviewing-transactions',
        'user-guide/bank-sync/sync-status-and-balances',
        'user-guide/bank-sync/linked-accounts',
        {
          type: 'category',
          label: 'Providers',
          collapsed: false,
          items: ['user-guide/bank-sync/providers/simplefin'],
        },
      ],
    },
    'user-guide/auto-match',
  ],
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
    'self-hosting/bank-sync',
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
