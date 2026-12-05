import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';
 
const AVATAR = '/img/avatar.png';
 
const TOPICS = [
  {
    title: 'Pentesting',
    description:
      'Web application testing: techniques, tooling and notes from the field.',
    link: '/blog',
    linkLabel: 'Read posts',
  },
  {
    title: 'iOS',
    description:
      'iOS security, app testing and the occasional deep dive into how things work.',
    link: '/blog/tags/ios',
    linkLabel: 'Read posts',
  },
  {
    title: 'CTFs',
    description:
      'Writeups for retired boxes and finished CTF challenges, step by step.',
    link: '/ctf',
    linkLabel: 'See writeups',
  },
];
 
function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const avatarUrl = useBaseUrl(AVATAR ?? '/');
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        {AVATAR && (
          <img className={styles.avatar} src={avatarUrl} alt="Kathryn" />
        )}
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.bio}>
        I'm Kathryn, a penetration tester interested in web security, iOS, online privacy and CTFs. Here I share my research, the tools I use and what I learn along the way.
          <br />
          <br />
          More posts coming soon...
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/blog">
            Read my blog
          </Link>
          <Link className="button button--secondary button--lg" to="/ctf">
            CTF Writeups
          </Link>
        </div>
      </div>
    </header>
  );
}
 
function Topics() {
  return (
    <section className="container margin-vert--xl">
      <div className="row">
        {TOPICS.map((topic) => (
          <div key={topic.title} className="col col--4 margin-bottom--lg">
            <div className={clsx('card', styles.topicCard)}>
              <div className="card__header">
                <Heading as="h3">{topic.title}</Heading>
              </div>
              <div className="card__body">
                <p>{topic.description}</p>
              </div>
              <div className="card__footer">
                <Link
                  className="button button--primary button--block"
                  to={topic.link}>
                  {topic.linkLabel}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
 
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <Topics />
      </main>
    </Layout>
  );
}
 