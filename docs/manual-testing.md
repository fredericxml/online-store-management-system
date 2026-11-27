# Manual verification

Use this checklist on a fresh local installation with a disposable database and a copy of the sample media. These are verification steps, not a record of completed tests.

## Public catalog

- [ ] Open the home page and confirm that sample products and media appear.
- [ ] Search by name and category, including an empty search and a search with no matches.
- [ ] Sort by newest products and likes.
- [ ] Open product details and navigate the media gallery.
- [ ] Like and unlike a product without signing in; confirm that the count and button update.
- [ ] Open the contact page and check that its information and image appear.

## Authentication and administration

- [ ] Provision the first administrator using the CLI and confirm that a second CLI provisioning attempt is rejected.
- [ ] Attempt login with invalid credentials, then sign in with valid credentials.
- [ ] Check that the management panel is unavailable when signed out.
- [ ] Sign in with remember-me enabled, close and reopen the browser, then sign out and confirm the session is cleared.
- [ ] Create a product with image and video attachments; check its public details.
- [ ] Edit product information, add and replace media, and remove an attachment.
- [ ] Delete the test product and confirm its catalog entry is removed.
- [ ] Edit contact information and its picture; verify the public contact page.
- [ ] Update the administrator profile, profile picture, and password.
- [ ] Create a second administrator; search for and view the account and its activity counters.
- [ ] Delete a disposable administrator account while retaining another account for access.

## Local checks

Run PHP syntax validation using the intended PHP 7.x runtime from the repository root on a Bash-compatible shell:

```sh
find application scripts -name '*.php' -print0 | xargs -0 -n 1 php -l
php -l index.php
find system -name '*.php' -print0 | xargs -0 -n 1 php -l
```

If Node.js is installed, check the application JavaScript syntax:

```sh
for file in public/js/*.js; do node --check "$file"; done
```

Syntax checks do not replace browser and database integration testing. Use the functional checklist to evaluate the application on the intended PHP and database versions.
