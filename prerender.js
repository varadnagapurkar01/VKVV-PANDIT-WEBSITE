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
    title: 'VKVV Pandit | Live Video-Guided Hindu Pujas Worldwide (60% OFF First Puja)',
    description: 'Living abroad? Perform authentic Hindu Pujas at home—Ganpati Abhishek, Rudra Abhishek, Shanti Path, Ram Raksha Path & seasonal festivals—with live 1-on-1 Pandit guidance.'
  },
  {
    path: '/ganpati',
    title: 'Ganeshotsav & Ganpati Puja Live Online | VKVV Pandit',
    description: 'Celebrate Ganesh Utsav & Ganpati Abhishek at home worldwide with authentic Prana Pratishtha and live 1-on-1 Pandit guidance.'
  },
  {
    path: '/diwali',
    title: 'Diwali Lakshmi Puja, live from home | VKVV Pandit',
    description: 'Perform authentic Diwali Lakshmi Puja & Chopda Pujan at home with 1-on-1 live video guidance from VKVV Pandit, wherever you live (USA, UK, Canada).'
  },
  {
    path: '/navratri',
    title: 'Navratri Puja & Ghatasthapana Booking 2026 | VKVV Pandit',
    description: 'Book authentic Navratri Puja, Ghatasthapana & Durga Saptashati Path guided by Vedic Pandits online worldwide.'
  },
  {
    path: '/catalog',
    title: 'Sacred Vedic Rituals & Gallery | VKVV Pandit',
    description: 'Explore authentic Vedic rituals, Griha Pravesh, Satyanarayan, Vastu Shanti, and sacred celebrations guided live over Google Meet.'
  },
  {
    path: '/gallery',
    title: 'Sacred Vedic Gallery | VKVV Pandit',
    description: 'Explore sacred memories and visual gallery of authentic Vedic ceremonies guided live across the globe.'
  },
  {
    path: '/about',
    title: 'About VKVV Pandit | Authentic Vedic Heritage & Gurukul Tradition',
    description: 'Learn about VKVV Pandit, our lineage of Vedic scholars, Sanskrit Gurukul tradition, and mission to serve global Hindu families.'
  },
  {
    path: '/contact',
    title: 'Contact VKVV Pandit | WhatsApp & Direct Puja Booking',
    description: 'Get in touch with VKVV Pandit on WhatsApp or phone for personalized Puja consultation, Muhurat guidance, and ritual bookings.'
  },
  {
    path: '/pricing',
    title: 'Transparent Pricing & Dakshina | VKVV Pandit',
    description: 'Transparent pricing list for live video-guided Hindu ritual sessions and Annual Family Seva.'
  },
  {
    path: '/how-it-works',
    title: 'How It Works | 4-Step Live Video Ritual Guidance | VKVV Pandit',
    description: 'Learn how live video ritual guidance works: select ritual and Muhurat, get supermarket prep checklist, connect on Google Meet, and receive blessings.'
  },
  {
    path: '/terms',
    title: 'Terms & Conditions | VKVV Pandit',
    description: 'Terms and Conditions governing live video-guided Vedic ritual services, scheduling, and devotional facilitations.'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | VKVV Pandit',
    description: 'Privacy Policy regarding confidential Sankalpa details, secure payment processing, and protection of family information.'
  },
  {
    path: '/refund-policy',
    title: 'Refund & Cancellation Policy | VKVV Pandit',
    description: 'Clear cancellation and refund policy with guidelines for online Hindu ritual sessions.'
  },
  {
    path: '/samagri',
    title: 'Puja Samagri List & Preparation Guide | VKVV Pandit',
    description: 'Complete list of required Puja Samagri and household items for Vedic ceremonies at home.'
  },
  {
    path: '/annual-seva',
    title: 'Annual Family Seva | Year-Round Vedic Guidance | VKVV Pandit',
    description: 'Enroll in Annual Family Seva for monthly pujas, birthday sankalps, and authentic Vedic guidance throughout the year.'
  },
  {
    path: '/birthday',
    title: 'Janmotsav & Birthday Vedic Puja | VKVV Pandit',
    description: 'Celebrate your birthday with sacred Vedic Ayushya Sukta chanting, Nakshatra Shanti, and divine blessings.'
  },
  {
    path: '/ritual/vastu-shanti',
    title: 'Vastu Shanti Puja & Hawan | VKVV Pandit',
    description: 'Sanctify your new home with authentic Vastu Shanti Puja guided live over Google Meet by Vedic Pandits.'
  },
  {
    path: '/ritual/satyanarayan',
    title: 'Shree Satyanarayan Puja & Katha | VKVV Pandit',
    description: 'Express family gratitude and invoke Lord Vishnu\'s blessings with Shree Satyanarayan Puja guided live over Google Meet.'
  },
  {
    path: '/ritual/shanti-paat',
    title: 'Vedic Shanti Paat Chanting | VKVV Pandit',
    description: 'Invoke deep peace with traditional Vedic Shanti Paat chanted by learned Pandits.'
  },
  {
    path: '/ritual/janmotsav',
    title: 'Janmotsav Ayushya Sukta Puja | VKVV Pandit',
    description: 'Celebrate birthdays and welcoming new children with auspicious Vedic Nakshatra Shanti and Ayushya Sukta.'
  },
  {
    path: '/ritual/ram-stotra',
    title: 'Shree Ram Stotra Paat | VKVV Pandit',
    description: 'Participate in sacred Ram Stotra recitation guided step-by-step by learned Pandits.'
  },
  {
    path: '/ritual/ram-raksha',
    title: 'Shri Ram Raksha Path | VKVV Pandit',
    description: 'For courage, protection, and divine support for your family abroad with live Pandit guidance.'
  },
  {
    path: '/ritual/ganpati-abhishek',
    title: 'Ganpati Abhishek & Atharvashirsha | VKVV Pandit',
    description: 'For a successful new beginning (job, home, business, or new venture) guided live 1-on-1 by VKVV Pandit.'
  },
  {
    path: '/ritual/rudra-abhishek',
    title: 'Rudra Abhishek Puja | VKVV Pandit',
    description: 'For inner peace, mental strength, and freedom from stress guided live by VKVV Pandit.'
  },
  {
    path: '/ritual/hanuman-paat',
    title: 'Hanuman Chalisa & Sundarkand Paat | VKVV Pandit',
    description: 'Experience sacred Hanuman Chalisa and Sundarkand recitation guided with traditional Sanskrit phonetics.'
  },
  {
    path: '/ritual/prdnya-vivardhan',
    title: 'Pradnya Vivardhan Stotra Paat | VKVV Pandit',
    description: 'Traditional Pradnya Vivardhan Stotra chanting session fostering focused learning and devotion.'
  },
  {
    path: '/ritual/shraddha',
    title: 'Shraddha Karma & Pinda Daan | VKVV Pandit',
    description: 'Honor departed ancestors and seek their peace with exact Vedic Gotra Vidhi guided with care.'
  },
  {
    path: '/ritual/pitru-tarpan',
    title: 'Pitru Tarpan Vidhi on 14th Day | VKVV Pandit',
    description: 'Perform sacred water and sesame offerings to fulfill ancestral duties and bring peace to the family.'
  },
  {
    path: '/ritual/nav-chandi-pooja',
    title: 'Nav Chandi Pooja & Durga Saptashati Path | VKVV Pandit',
    description: 'Participate in complete Durga Saptashati Path and Nav Chandi Havan guided live by Vedic Pandits.'
  },
  {
    path: '/ritual/diwali-lakshmi-puja',
    title: 'Diwali Lakshmi Pooja & Chopda Pujan 2026 | VKVV Pandit',
    description: 'Perform authentic Diwali Lakshmi Puja at home with live video guidance from a pandit, wherever you live (USA, UK, Canada).'
  },
  {
    path: '/ritual/diwali-pooja',
    title: 'Diwali Lakshmi Pooja & Chopda Pujan 2026 | VKVV Pandit',
    description: 'Perform authentic Diwali Lakshmi Puja at home with live video guidance from a pandit, wherever you live (USA, UK, Canada).'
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
