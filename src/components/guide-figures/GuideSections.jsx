import React from 'react';
import DocCardList from '@theme/DocCardList';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';

/** List every section and page of the current sidebar as Docusaurus' own cards, leaving out the page showing them

A topic's own page can use DocCardList alone, since it lists its category. The user guide's front page
belongs to no category, so it reads the whole sidebar instead, and a new topic folder appears here on its own
*/
export function GuideSections() {
  const sidebar = useDocsSidebar();
  const items = sidebar.items.filter((item) => !(item.type === 'link' && item.docId === 'user-guide/index'));
  return <DocCardList className="docs-category-cards" items={items} />;
}
