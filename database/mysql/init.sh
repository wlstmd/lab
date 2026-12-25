# One block per app database.
mysql -uroot -p"$MYSQL_ROOT_PASSWORD" <<SQL
CREATE DATABASE IF NOT EXISTS dormitory;
CREATE USER IF NOT EXISTS 'dormitory'@'%' IDENTIFIED BY '$DORMITORY_PASSWORD';
GRANT ALL PRIVILEGES ON dormitory.* TO 'dormitory'@'%';
SQL
