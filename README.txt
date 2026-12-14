WILLOW VALE MEDIA WEBSITE

A responsive, multi-page static website for Willow Vale Media.

PAGES
- index.html       Home
- about.html       About
- services.html    Services
- work.html        Illustrative portfolio concepts
- packages.html    Indicative packages and starting prices
- faq.html         Frequently asked questions
- contact.html     Project enquiry form

ASSETS
- assets/style.css  Site styling and responsive layouts
- assets/main.js   Mobile navigation, enquiry email and dynamic copyright year

3D (WEBGL)
- assets/scene3d.js adds the interactive 3D hero, the scroll-driven layers section (home page) and a smaller 3D scene in each inner page header.
- It loads three.js r128 from cdnjs, so an internet connection is needed for the 3D. Without it (or without WebGL) the site still works, just without the 3D.
- Motion is switched off for visitors who prefer reduced motion.

SUPABASE (SAVING ENQUIRIES)
ALREADY SET UP: project "willow-vale-media" (Sydney) with the enquiries table and the keys in assets/config.js. Steps below are for reference or a new project.
1. Create a free project at supabase.com.
2. SQL Editor: paste and run supabase/schema.sql. It creates an "enquiries" table that the website can add to but never read.
3. Project Settings > API: copy the Project URL and the anon/publishable key into assets/config.js (supabaseUrl, supabaseAnonKey). Never use the service_role key in the site.
4. View enquiries in Table Editor > enquiries. Spam is reduced by a hidden honeypot field.

PREVIEW
Open index.html in a web browser. No build tools are required.

BEFORE PUBLISHING
1. Confirm that hello@willowvalemedia.com is an email address you control, or replace it everywhere with your real business email.
2. Confirm all package prices, inclusions and service descriptions. The prices shown are indicative examples and should not be treated as a final quote.
3. The contact form opens the visitor's email application; it does not store or send enquiries through a server. For automatic submissions, connect a form service or backend.
4. Add your real phone number, social links, business details and any required Australian business/legal information.
5. The work page clearly labels its examples as concepts. Replace them with genuine projects and obtain permission before publishing client work or testimonials.
6. Connect a custom domain and configure analytics only after adding an appropriate privacy notice and consent controls where required.

The website uses Google Fonts via an external stylesheet. A system-font fallback is included.
