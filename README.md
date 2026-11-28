# Online Store Management System — Frontend Demo

Static GitHub Pages demonstration reconstructed from the final full-stack CodeIgniter application. The original public and administrative view markup, custom CSS, navigation labels, forms, product media and sample catalog/contact content are retained, with delivery-sized media assets. PHP rendering and database endpoints are replaced by browser-side JavaScript.

## Run the demo

Publish the contents of this folder as the root of a GitHub Pages site, or serve it locally over HTTP on localhost. No PHP, MySQL, package installation, build command or backend is required. For example:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. Use HTTPS for a deployed site. Routes use URL hashes, so refreshing a nested demo route does not require server rewrites.

### Demo administrator

- Username: `admin`
- Password: `smile`

Choose **Log in** in the original navbar (open the hamburger menu on smaller screens), enter the demo credentials above, and submit the original login form. A successful login opens **Manage** automatically, where the original admin sidebar is available. Use **Manage** in the navbar to return to the management screens. Log out using the original account controls. The administrator is fictional. Never enter a real password or sensitive information: this is a public browser-only simulation, not a secure authentication system.

## Included views

| Area | Screens |
| --- | --- |
| Public | Home/product catalog, Contact, Log in |
| Product | New Product, Edit Products, Edit Product, Edit Product Library |
| Contact | Edit Contact |
| Profile | Edit Profile, Change Password |
| Admin | View Admins, View Admin Profile, New Admin |
| Account | Delete Account |

The product detail carousel and like/unlike action, search and sorting, responsive navbar, expandable admin sidebar, profile/contact picture modals, product and media CRUD, admin account flows, password visibility, action counters, and remember-me behavior are implemented locally. Uploaded media and demo records are stored in IndexedDB on the visitor's browser; the session is browser-local. Changes do not affect a server or another visitor. Browser storage can be unavailable or limited, in which case persistent changes may not survive refresh.

To restore the original demo data, open the site's root with `?reset-demo=1` and confirm the reset (for example `https://example.github.io/demo/?reset-demo=1`). This is useful if the sample administrator has been deleted or its credentials changed.

## Deployment

- **Separate `gh-pages` branch:** place these files at the root of the branch and configure GitHub Pages to publish that branch's root.
- **Separate demo repository:** put these files at the repository root and publish `main` / root.
- **Existing full-stack repository:** keep the PHP source and historical commits intact. Do not replace the main branch with this static demo.

All asset paths are relative and compatible with a GitHub project site hosted under a repository-name subpath. `.nojekyll` is included.

## Fidelity and limitations

- Original custom `style.css` and `sidebar.css` are copied unchanged. The 14 application screens and three search fragments are translated from their corresponding PHP templates; the two shared header templates provide the original navigation and sidebar.
- Bundled images use WebP at sizes appropriate for the original layout (product images up to 1440 px, contact image 768 px, profile pictures 384 px). The sample video is a 720p H.264/AAC MP4 with fast-start metadata for streaming. Video loading is deferred until needed where possible. Existing browser-local records referencing the previous image filenames are migrated automatically; visitor-uploaded files remain unchanged.
- The sanitized SQL dump supplies the initial product, media and contact data. The admin fixture is fictional; the demo login page includes a small credential hint. Unused assets and the PHP framework are not needed in this static edition.
- The primary CDN dependencies match the original Bootstrap 4.5.0 and jQuery 3.5.1 versions. If the CDN is unavailable, included Bootstrap 4.3.1 and jQuery 3.7.1 are used as compatible fallbacks; minor visual or behavioral differences are possible.
- Actual server authentication, CSRF validation, database transactions, filesystem writes, server-side upload validation and multi-user synchronization are not reproduced. All actions are browser-only. Browser video codec support may vary.
- Validation: all three application JavaScript files passed Node syntax checks. All 19 converted templates were compared with the previous demo using populated, empty-media, video-first and guest fixtures; rendered markup matches apart from optimized asset references and video loading attributes. Static asset references and legacy image-name migration were checked. Full browser interaction and pixel-by-pixel comparison were not completed because the execution environment blocked browser navigation and CDN access. Test the published demo before adding its link to the main README.

## Structure

- `index.html`: static entry point and library loader
- `js/views.js`: converted original view templates
- `js/data.js`: sanitized catalog/contact seed and fictional administrator
- `js/demo.js`: routing, client-side persistence and interactions
- `public/`: original custom styles and optimized sample assets
- `vendor/`: compatible offline dependency fallbacks

First-party HTML, CSS and JavaScript remain unbundled and unminified. Third-party libraries retain their distributed filenames, formats and license notices.

## Third-party notices

Bootstrap and jQuery are distributed under the MIT license; see `vendor/LICENSES.txt`. CodeIgniter is the framework of the original full-stack application and is not included in this browser-only edition.
