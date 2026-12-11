import MDXComponents from '@theme-original/MDXComponents';
import {UiElement, UiPath} from '@site/src/components/app-reference/AppReferences';
import {GuideCards, GuideFacts, GuideFlow, GuideSteps} from '@site/src/components/guide-figures/GuideFigures';
import {GuideShot} from '@site/src/components/guide-figures/GuideShot';

import RedditUser from '@site/src/components/special-thanks/RedditUser';

export default {...MDXComponents, UiElement, UiPath, RedditUser, GuideCards, GuideFacts, GuideFlow, GuideShot, GuideSteps};
