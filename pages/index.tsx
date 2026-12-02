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
        <title>Pratham Raj — AI/ML, Data Science & Software Engineering</title>
        <meta
          name="description"
          content="Pratham Raj — B.Tech CSE student at Bennett University. B.Tech CSE student at Bennett University building software, machine learning projects, and deployed products."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Pratham Raj — Builder & Vibe Coder" />
        <meta
          property="og:description"
          content="AI/ML, data science and software engineering projects—from research experiments to client-facing web products."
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
