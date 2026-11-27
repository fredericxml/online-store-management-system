# Configuration

## 1. Local web server

Place the project in an Apache document root, such as `htdocs/olshop`. Enable `mod_rewrite` and permit `.htaccess` rewrite directives for the application directory. The root `.htaccess` routes application requests through `index.php` and blocks HTTP access to internal project directories and database/configuration metadata.

Use a local-only server. Do not expose the repository root or uploaded media to untrusted traffic without reviewing access restrictions and ensuring that uploads cannot execute as scripts.

Use PHP 7.3 or 7.4 for this bundled framework. PHP 7.x is end-of-life, and the bundled profiler uses syntax unsupported by PHP 8. Keep the server isolated and accessible only locally. Enable the `mysqli`, `fileinfo`, and `session` PHP extensions. Ensure the web server process can write to:

- `public/product/`
- `public/img/`
- `public/img/profile_picture/`
- `application/cache/` and `application/logs/` when used by the framework
- The PHP session storage directory

Grant only the permissions needed by the server process; avoid making directories writable by everyone.

## 2. Database

Create an empty database using a database administration account, then import the provided schema. For example, from the project root with the MySQL command-line client:

```sh
mysql -u root -p -e 'CREATE DATABASE olshop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;'
mysql -u root -p olshop < olshop.sql
```

Alternatively, create the database and import `olshop.sql` in phpMyAdmin. Create a dedicated application database user with `SELECT`, `INSERT`, `UPDATE`, and `DELETE` privileges on that database. Do not use the database administrator account for the application.

The schema contains four tables: `admin`, `contact`, `product`, and `product_library`. Sample products, media associations, and store information are included; the `admin` table is initially empty.

## 3. Environment variables

The application reads these variables from the PHP process:

| Variable | Local default | Purpose |
| --- | --- | --- |
| `APP_BASE_URL` | `http://localhost/olshop/` | Application URL, including its subdirectory |
| `DB_HOST` | `localhost` | Database host |
| `DB_PORT` | `3306` | Database port |
| `DB_NAME` | `olshop` | Database name |
| `DB_USER` | `olshop` | Database username |
| `DB_PASSWORD` | Empty | Database password |

Configure the variables in your local Apache/PHP environment (for example, using Apache `SetEnv` directives in a private server configuration when `mod_env` is available). Restart the web server after configuration. Set the same `DB_*` values in the command-line environment when provisioning an administrator. Shell variables are not automatically inherited by an already-running Apache service.

The application does not automatically load `.env` files. Keep real credentials out of source control.

Example for a Bash shell, adjusting values to match your installation:

```sh
export APP_BASE_URL='http://localhost/olshop/'
export DB_HOST='localhost' DB_PORT='3306' DB_NAME='olshop' DB_USER='olshop'
read -rs -p 'Database password: ' DB_PASSWORD; echo
export DB_PASSWORD
```

For PowerShell, environment variables use `$env:VARIABLE_NAME = 'value'`. Configure passwords privately and do not commit them to the repository.

The store display name is set by `shop_name` in `application/config/config.php`. Update store contact content through the administration panel.

## 4. Initial administrator

From the project root, set `ADMIN_PASSWORD` to a unique password of 12–72 bytes and run:

```sh
read -rs -p 'Administrator password: ' ADMIN_PASSWORD; echo
export ADMIN_PASSWORD
php scripts/create-admin.php admin "Administrator"
unset ADMIN_PASSWORD
```

The script refuses to run if an administrator already exists. Use the administration interface to create subsequent accounts. Open the configured base URL followed by `login` to sign in.

## 5. Media and frontend dependencies

Product media accepts JPG, JPEG, GIF, PNG, MP4, MKV, MOV, AVI, and WebM files, subject to PHP and framework MIME validation. Picture uploads accept JPG, JPEG, GIF, and PNG. The application sets a maximum upload size of 40,000 KB per file; PHP's `upload_max_filesize`, `post_max_size`, and `max_file_uploads` can impose lower limits. The browser's ability to play videos depends on its supported codecs and containers.

Bootstrap, jQuery, and Popper are loaded from CDNs. A network connection is required to load those resources.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Database connection error | Database service, imported schema, `DB_*` variables, and user permissions |
| Administrator setup fails | CLI `mysqli` extension, matching DB configuration, and whether an admin already exists |
| Routes return 404 | Apache rewrite module, `.htaccess` permissions, and base URL |
| Images or styles do not load | Base URL, public asset paths, and network access for CDN assets |
| File uploads fail | Directory permissions, PHP upload limits, and supported file types |
| Session or CSRF errors | Cookies, session storage permissions, consistent base URL, and expired forms |

This application uses CodeIgniter 3.1.11 and is intended for local demonstration. Review compatibility and security before any public deployment.
