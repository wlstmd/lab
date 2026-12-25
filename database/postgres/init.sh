# One block per app database.
psql -v ON_ERROR_STOP=1 -U postgres <<SQL
CREATE ROLE authentik LOGIN PASSWORD '$AUTHENTIK_PASSWORD';
CREATE DATABASE authentik OWNER authentik;
SQL
