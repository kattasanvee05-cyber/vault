<<<<<<< HEAD
# Team15 Password Manager

Team15 Password Manager is a beginner-friendly Python project for a password
manager and secure vault, with planned support for two-factor authentication,
account recovery, and cloud backups.

## Project structure

- `app/routes/` - Flask routes for authentication, the vault, TOTP, backups,
  and recovery.
- `app/services/` - Application logic for passwords, encryption, TOTP, and
  cloud services.
- `app/models/` - Data models for users, credentials, and backups.
- `app/templates/` and `app/static/` - HTML templates and frontend assets.
- `database/` - Database connection and schema files.
- `tests/` - Automated tests.
- `run.py` and `config.py` - Application entry point and configuration.

The files are intentionally empty where application code belongs. No
application functionality has been implemented yet.

## Setup

1. Create and activate a virtual environment:

   ```text
   python -m venv .venv
   ```

   On Windows, activate it with:

   ```text
   .venv\Scripts\activate
   ```

2. Install the project dependencies:

   ```text
   pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` when environment-based configuration is
   added. Keep real credentials and keys out of source control.

The application is a project scaffold only; it is not runnable until its
functionality is implemented.
=======
# team-15
Project repository for Team 15
>>>>>>> b44c5e941631ed31dfe0898a2dc8fe8a0a1753da
