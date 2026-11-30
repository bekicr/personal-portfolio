# Bereket Hailu — Personal Portfolio

A React portfolio built with Vite, Framer Motion, and Lenis. The PHP and MySQL API in `api/` powers the admin portal, contact inbox, and editable portfolio content.

## Run the portfolio

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Set up the API

The API is intended for PHP with MySQL, such as a local XAMPP setup. Start Apache and MySQL, then import `api/database.sql` using phpMyAdmin. Update the database settings in `api/config.php` for your environment. Keep any real production credentials private.

The database schema does not create a shared admin account. To create your own, generate a password hash with PHP:

```sh
php -r "echo password_hash('YOUR_UNIQUE_PASSWORD', PASSWORD_DEFAULT), PHP_EOL;"
```

Then insert your email and the generated hash into the `admin_users` table:

```sql
INSERT INTO admin_users (email, password_hash)
VALUES ('you@example.com', 'PASTE_THE_GENERATED_HASH_HERE');
```
