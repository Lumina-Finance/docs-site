import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import LastUpdated from '@theme/LastUpdated';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HeroImage} from '@site/src/components/hero-image/HeroImage';
import {TourVideo} from '@site/src/components/tour-video/TourVideo';
import {CORE_RAW_URL, CORE_RELEASE_TAG} from '@site/src/core-release';

// The same demo the main repository's README shows, served from GitHub rather than bundled here
const DEMO_VIDEO_URL = `https://cdn.jsdelivr.net/gh/Lumina-Finance/lumina-finance@${CORE_RELEASE_TAG}/docs/demo.mp4`;
// The README's hero screenshots, also served from GitHub
const HERO_SOURCES = {
  light: `${CORE_RAW_URL}/docs/screenshots/hero_light.png`,
  dark: `${CORE_RAW_URL}/docs/screenshots/hero_dark.png`,
};

/** Give readers a direct starting point for using or operating the app */
export default function Home() {
  const {siteConfig: {customFields}} = useDocusaurusContext();

  return (
    <Layout
      title="Documentation"
      description="Guides for self-hosting Lumina Finance."
    >
      <main className="docs-home">
        <header className="docs-home-intro">
          <p className="docs-eyebrow">Documentation</p>
          <h1><span aria-hidden="true">👋🏻 </span>Welcome to Lumina Finance</h1>
        </header>

        <p>
          Lumina Finance is modern and easy to use personal finance software designed to make managing your money and understanding your spending behaviour easy and intuitive.
        </p>

        <figure className="docs-home-hero">
          <HeroImage
            sources={HERO_SOURCES}
            alt="Lumina Finance shown on desktop, tablet, and mobile"
            width={3200}
            height={1800}
          />
          <figcaption className="docs-home-hero-note">
            <em>*Psst. Change the doc site to dark mode to see the hero image in dark mode!</em>
          </figcaption>
        </figure>

        <p>
          This is the documentation site for Lumina Finance. Here, you will find some helpful articles and write-ups on using the application and self-hosting it at home. We hope you will enjoy using Lumina Finance!
        </p>

        <section className="docs-home-tour">
          <TourVideo src={DEMO_VIDEO_URL} title="Take a quick tour" label="A tour of Lumina Finance's main pages" />
        </section>

        <div className="docs-paths">
          <Link className="docs-path" to="/self-hosting/getting-started/">
            <h2>Self-hosting</h2>
            <p>Instructions and tutorials on how to self host Lumina Finance at home</p>
            <span className="docs-path-action">
              Read more <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Link className="docs-path" to="/user-guide/bank-sync/">
            <h2>User guide</h2>
            <p>Guides to using Lumina Finance, starting with bank sync</p>
            <span className="docs-path-action">
              Read more <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
        <footer className="margin-top--lg">
          <LastUpdated lastUpdatedAt={customFields.homeLastUpdatedAt} />
        </footer>
      </main>
    </Layout>
  );
}
