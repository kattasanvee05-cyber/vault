Password Manager and Secure Vault with Cloud Backup

1. Project Overview

A secure web-based application designed to store, manage and protect user credentials. It provides encrypted credential storage, secure authentication, two-factor authentication and encrypted cloud backup to ensure data security and availability.

2. Objectives

- Provide secure storage and management of passwords.
- Protect sensitive data using encryption.
- Strengthen authentication using TOTP-based 2FA.
- Provide recovery mechanisms for users.
- Enable encrypted cloud backup and restoration.

3. Key Features

- User Registration and Login
- Master Password Authentication
- Secure Credential Management
- Argon2id Password Hashing
- Vault Data Encryption and Decryption
- TOTP-Based Two-Factor Authentication
- QR Code-Based Authenticator Setup
- Recovery Codes
- Nextcloud Cloud Backup and Restore
- CSRF Protection and Login Rate Limiting

4. Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, Flask
- Database: SQLite
- Password Hashing: Argon2id
- Encryption: Python Cryptography Library
- Two-Factor Authentication: PyOTP (TOTP)
- QR Code Generation: qrcode, Pillow
- Cloud Storage: Nextcloud
- Cloud Communication: WebDAV over HTTPS
- Version Control: Git and GitHub

5. Security

The application uses secure password hashing, encryption, two-factor authentication, CSRF protection and login rate limiting to protect user accounts and stored credentials.

6. Cloud Backup

Encrypted backup files are stored in Nextcloud through WebDAV over HTTPS. The application supports downloading and restoring backups when required.

7. Project Structure

The project follows a modular architecture with separate folders for application routes, services, database operations, models, frontend templates, static files and testing.

8. Project Team

Team 15

9. Project Status

Initial Development
