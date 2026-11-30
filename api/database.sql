-- ============================================================
--  Bereket portfolio — database schema and admin setup
--  Import this once in phpMyAdmin, or run:
--    mysql -u root -e "source c:/xampp/htdocs/portfolio-hero/api/database.sql"
-- ============================================================

CREATE DATABASE IF NOT EXISTS bereket_portfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE bereket_portfolio;

-- Admin accounts (login uses password_verify() against this hash) --------
CREATE TABLE IF NOT EXISTS admin_users (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email         VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Active login tokens (one row per signed-in browser) ---------------------
CREATE TABLE IF NOT EXISTS admin_sessions (
  token      CHAR(64)     NOT NULL,
  user_id    INT UNSIGNED NOT NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME     NOT NULL,
  PRIMARY KEY (token),
  KEY idx_sessions_user (user_id),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id)
    REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Editable page content, one row per section (hero, services, projects...) -
CREATE TABLE IF NOT EXISTS content (
  section    VARCHAR(64) NOT NULL,
  data       LONGTEXT    NOT NULL,
  updated_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (section)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact-form messages --------------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
  id         VARCHAR(40)  NOT NULL,
  name       VARCHAR(120) NOT NULL,
  email      VARCHAR(190) NOT NULL,
  phone      VARCHAR(60)  NOT NULL DEFAULT '',
  need       VARCHAR(60)  NOT NULL DEFAULT '',
  message    TEXT         NOT NULL,
  status     ENUM('unread','read','replied') NOT NULL DEFAULT 'unread',
  created_at DATETIME     NOT NULL,
  PRIMARY KEY (id),
  KEY idx_messages_status (status),
  KEY idx_messages_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- No shared administrator account is seeded. Create your own account with a unique password.
