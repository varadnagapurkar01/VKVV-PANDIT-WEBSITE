import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Minimal polyfills for Node SSR
globalThis.localStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
  clear: () => {}
};
globalThis.sessionStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
  clear: () => {}
};
globalThis.window = {
  scrollTo: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dataLayer: [],
  location: { pathname: '/', search: '', hash: '' }
};

const routes = [
  {
    path: '/',
    title: 'VKVV Pandits | Navratri Puja, Ghatasthapana & Durga Saptashati Path Worldwide',
    description: 'Celebrate Navratri with authentic Vedic Pandits. Live video-guided Ghatasthapana at home, or 5-10 min video Sankalp with complete Durga Saptashati Path performed for families in USA, UK, Canada, Australia & worldwide.'
  },
  {
    path: '/navratri',
    title: 'Navratri Puja & Ghatasthapana Booking 2026 | VKVV Pandits',
    description: 'Book authentic Navratri Puja, Ghatasthapana & Durga Saptashati Path guided by Vedic Pandits online worldwide.'
  },
  {
    path: '/catalog',
    title: 'Sacred Vedic Rituals & Gallery | VKVV Pandits',
    description: 'Explore authentic Vedic rituals, Griha Pravesh, Satyanarayan, Vastu Shanti, and sacred celebrations guided live via video call.'
  },
  {
    path: '/about',
    title: 'About VKVV Pandits | Authentic Vedic Heritage & Gurukul Tradition',
    description: 'Learn about VKVV Pandits, our lineage of Vedic scholars, Sanskrit Gurukul tradition, and mission to serve global Hindu families.'
  },
  {
    path: '/contact',
    title: 'Contact VKVV Pandits | WhatsApp & Direct Puja Booking',
    description: 'Get in touch with VKVV Pandits on WhatsApp or phone for personalized Puja consultation, Muhurat guidance, and ritual bookings.'
  },
  {
    path: '/samagri',
    title: 'Puja Samagri List & Preparation Guide | VKVV Pandits',
    description: 'Complete list of required Puja Samagri and household items for Vedic ceremonies at home.'
  },
  {
    path: '/annual-seva',
    title: 'Annual Family Seva | Year-Round Vedic Blessings | VKVV Pandits',
    description: 'Enroll in Annual Family Seva for monthly pujas, birthday sankalps, and spiritual protection throughout the year.'
  },
  {
    path: '/birthday',
    title: 'Janmotsav & Birthday Vedic Puja | VKVV Pandits',
    description: 'Celebrate your birthday with sacred Vedic Ayushya Sukta chanting, Nakshatra Shanti, and divine blessings.'
  },
  {
    path: '/ritual/vastu-shanti',
    title: 'Vastu Shanti Puja & Hawan | VKVV Pandits',
    description: 'Purify your new home and cleanse negative energies with authentic Vastu Shanti Puja guided live by Vedic Pandits.'
  },
  {
    path: '/ritual/satyanarayan',
    title: 'Shree Satyanarayan Puja & Katha | VKVV Pandits',
    description: 'Express family gratitude and invoke Lord Vishnu\'s blessings with Shree Satyanarayan Puja guided live via video call.'
  },
  {
    path: '/ritual/shanti-paat',
    title: 'Vedic Shanti Paat Chanting | VKVV Pandits',
    description: 'Invoke deep peace and remove household disharmony with Vedic Shanti Paat chanted by learned Brahmans.'
  },
  {
    path: '/ritual/janmotsav',
    title: 'Janmotsav Ayushya Sukta Puja | VKVV Pandits',
    description: 'Celebrate birthdays and welcoming new children with auspicious Vedic Nakshatra Shanti and Ayushya Sukta.'
  },
  {
    path: '/ritual/ram-raksha',
    title: 'Shree Ram Raksha Stotra Paat | VKVV Pandits',
    description: 'Invoke the supreme spiritual protection of Lord Rama with sacred Ram Raksha Stotra recitation.'
  },
  {
    path: '/ritual/hanuman-paat',
    title: 'Hanuman Chalisa & Sundarkand Paat | VKVV Pandits',
    description: 'Gain courage, mental strength, and protection from obstacles through sacred Hanuman recitation.'
  },
  {
    path: '/ritual/prdnya-vivardhan',
    title: 'Pradnya Vivardhan Stotra Paat | VKVV Pandits',
    description: 'Enhance wisdom, intellect, and academic success for students with sacred Pradnya Vivardhan Stotra chanting.'
  },
  {
    path: '/ritual/shraddha',
    title: 'Shraddha Karma & Pinda Daan | VKVV Pandits',
    description: 'Honor departed ancestors and seek their peace with exact Vedic Gotra Vidhi guided with care.'
  },
  {
    path: '/ritual/pitru-tarpan',
    title: 'Pitru Tarpan Vidhi on 14th Day | VKVV Pandits',
    description: 'Perform sacred water and sesame offerings to fulfill ancestral duties and bring peace to the family.'
  },
  {
    path: '/ritual/nav-chandi-pooja',
    title: 'Nav Chandi Pooja & Durga Saptashati Path | VKVV Pandits',
    description: 'Invoke Maa Durga\'s supreme protective grace with complete Durga Saptashati Path and Nav Chandi Havan.'
  }
];

async function prerender() {
  console.log('--- Starting build-time prerendering ---');

  // Step 1: Build the SSR bundle
  const ssrOutDir = path.resolve(__dirname, 'dist-ssr');
  console.log('Building SSR bundle...');
  execSync('npx vite build --ssr entry-prerender.jsx --outDir dist-ssr', {
    stdio: 'inherit',
    cwd: __dirname
  });

  // Step 2: Import the renderPage function
  const entryPath = path.resolve(ssrOutDir, 'entry-prerender.js');
  const { renderPage } = await import(`file://${entryPath.replace(/\\/g, '/')}`);

  // Step 3: Read template dist/index.html
  const distDir = path.resolve(__dirname, 'dist');
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first!');
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  // Step 4: Render each route and write out HTML
  for (const { path: routePath, title, description } of routes) {
    try {
      const appHtml = renderPage(routePath);
      let pageHtml = template;

      // Inject rendered content into #root
      pageHtml = pageHtml.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`
      );

      // Replace title
      if (title) {
        pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
        pageHtml = pageHtml.replace(/<meta property="og:title" content="[\s\S]*?"/i, `<meta property="og:title" content="${title}"`);
      }

      // Replace description
      if (description) {
        pageHtml = pageHtml.replace(/<meta name="description" content="[\s\S]*?"/i, `<meta name="description" content="${description}"`);
        pageHtml = pageHtml.replace(/<meta property="og:description" content="[\s\S]*?"/i, `<meta property="og:description" content="${description}"`);
      }

      // Determine output paths
      if (routePath === '/') {
        fs.writeFileSync(templatePath, pageHtml, 'utf8');
        console.log(`✓ Prerendered [${routePath}] -> dist/index.html (${appHtml.length} chars)`);
      } else {
        const routeDir = path.join(distDir, routePath.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        const indexPath = path.join(routeDir, 'index.html');
        fs.writeFileSync(indexPath, pageHtml, 'utf8');

        // Also write routePath.html for servers serving without trailing slash
        const directHtmlPath = path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
        fs.mkdirSync(path.dirname(directHtmlPath), { recursive: true });
        fs.writeFileSync(directHtmlPath, pageHtml, 'utf8');

        console.log(`✓ Prerendered [${routePath}] -> ${indexPath} (${appHtml.length} chars)`);
      }
    } catch (err) {
      console.error(`✗ Error prerendering route ${routePath}:`, err);
    }
  }

  // Step 5: Clean up dist-ssr
  try {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
    console.log('Cleaned up dist-ssr temporary directory.');
  } catch (_e) {}

  console.log('--- Prerendering complete for all routes! ---');
}

prerender().catch(err => {
  console.error('Prerender fatal error:', err);
  process.exit(1);
});
