import MDXComponents from '@theme-original/MDXComponents';
import {UiElement, UiPath} from '@site/src/components/app-reference/AppReferences';
import {GuideCards, GuideFacts, GuideFlow, GuideSteps} from '@site/src/components/guide-figures/GuideFigures';
import {GuideBanner} from '@site/src/components/guide-figures/GuideBanner';
import {GuideClip} from '@site/src/components/guide-figures/GuideClip';
import {GuideSections} from '@site/src/components/guide-figures/GuideSections';
import {GuideShot} from '@site/src/components/guide-figures/GuideShot';
import DocCardList from '@theme/DocCardList';

import RedditUser from '@site/src/components/special-thanks/RedditUser';

export default {...MDXComponents, UiElement, UiPath, RedditUser, DocCardList, GuideBanner, GuideCards, GuideClip, GuideFacts, GuideFlow, GuideSections, GuideShot, GuideSteps};
