import type { NextPage } from 'next';
import Head from 'next/head';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Pratham Raj — Builder & Vibe Coder</title>
        <meta
          name="description"
          content="Pratham Raj — B.Tech CSE student at Bennett University. Full-stack developer, AI enthusiast, and builder of seamless digital experiences."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Pratham Raj — Builder & Vibe Coder" />
        <meta
          property="og:description"
          content="Full-stack developer building clean UIs, real projects, and software that actually helps people."
        />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#050508" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <Nav />

      {/* Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
};

export default Home;
