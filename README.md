# Online Store Management System

An online store management system featuring multi-admin authentication, multimedia product management, and dynamic product discovery.

Built with PHP and CodeIgniter 3, the application provides a public product catalog and an administration panel for managing products, media, store information, and administrator accounts. Visitors can browse and interact with products without creating an account.

## Preview

![Administration panel — product creation](public/img/preview.png)

## Features

### Public catalog

- Browse products with image and video previews.
- Search by product name or category and sort by newest products or likes.
- View product details, prices, descriptions, and multimedia galleries.
- Like and unlike products without signing in.
- View store contact information.

### Administration

- Sign in with an administrator account, with optional remember-me functionality.
- Create, edit, search, and delete products.
- Upload multiple images and videos; add, replace, or remove individual media files.
- Edit store contact information and its associated image.
- Create additional administrator accounts, search administrator profiles, and view product activity counters.
- Manage personal profile information, profile pictures, passwords, and account deletion.

## Technology stack

| Layer | Technology |
| --- | --- |
| Backend | PHP, CodeIgniter 3.1.11 |
| Database | MySQL / MariaDB |
| Frontend | HTML, CSS, JavaScript, Bootstrap 4.5, jQuery 3.5 |
| Communication | AJAX, JSON |
| Web server | Apache with URL rewriting |

## Getting started

### Requirements

- PHP 7.3 or 7.4 in an isolated local environment (CodeIgniter 3.1.11).
- PHP extensions: `mysqli`, `fileinfo`, and `session`.
- MySQL or MariaDB and Apache with `mod_rewrite` enabled.
- Internet access for the frontend libraries loaded from CDNs.

The framework is included in `system/`; no frontend build step or Composer installation is required. The original database export was generated with PHP 7.3.12 and MariaDB 10.4.10. The bundled framework contains syntax incompatible with PHP 8. PHP 7.x is end-of-life; use an isolated local environment rather than a publicly accessible server.

### Installation

1. Clone the repository or extract the source into your local Apache document root (for example, `htdocs/olshop`).
2. Create an empty database and import [`olshop.sql`](olshop.sql). The dump includes sample catalog data but no administrator accounts.
3. Configure `APP_BASE_URL` and the `DB_*` environment variables for both Apache/PHP and your command-line environment. Enable `.htaccess` rewriting and ensure the upload directories are writable.
4. From the project root, create the first administrator with `scripts/create-admin.php` using an `ADMIN_PASSWORD` environment variable.
5. Open `http://localhost/olshop/` for the catalog or `http://localhost/olshop/login` for administration, adjusting the URL to your configuration.

See the [configuration guide](docs/configuration.md) for commands, variable defaults, and troubleshooting. See the [manual verification guide](docs/manual-testing.md) for a local functional checklist.

## Project structure

```text
application/
  config/        Application and database configuration
  controllers/   Public pages, authentication, and administration
  core/          Shared controller logic
  helpers/       Application helpers
  models/        Database operations
  views/         Page templates and user interface
public/
  css/           Application styles
  img/           Store and profile images
  js/            Client-side behavior and AJAX
  product/       Product images and videos
system/          CodeIgniter framework
docs/            Configuration, verification, and third-party notices
scripts/         Initial administrator provisioning
olshop.sql       Database schema and demonstration data
index.php        Application entry point
```

## Project scope

This project focuses on catalog management and product discovery rather than order processing. Shopping carts, checkout, payments, and inventory tracking are outside its scope.

It is intended for local demonstration and educational use. Review the framework, authentication, upload handling, and web server configuration before considering any public deployment.

## Credits

- [CodeIgniter](https://codeigniter.com/), distributed with its [MIT license](license.txt).
- [Bootstrap](https://getbootstrap.com/), [jQuery](https://jquery.com/), and [Popper](https://popper.js.org/).
- Sample media from Pixabay: [portrait](https://pixabay.com/photos/pretty-woman-young-female-lifestyle-1509956/), [arctic fox](https://pixabay.com/photos/iceland-arctic-fox-fox-animal-1979445/), and [starry sky video](https://pixabay.com/videos/star-long-exposure-starry-sky-sky-6962/).

The bundled framework's [contribution guide](docs/third-party/codeigniter-contributing.md) and [package metadata](docs/third-party/codeigniter-composer.json) are retained for reference.
