/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Booking } from './components/Booking';
import { StyleVisualizer } from './components/StyleVisualizer';
import { Map } from './components/Map';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { Language, translations } from './translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} t={t.nav} />
      <main>
        <Hero t={t.hero} />
        <Services t={t.services} />
        <Gallery t={t.gallery} />
        <StyleVisualizer t={t.visualizer} />
        <Booking t={t.booking} />
        <Map t={t.map} />
      </main>
      <Footer t={t.footer} navT={t.nav} />
      <Chatbot lang={lang} t={t.chat} />
    </div>
  );
}





