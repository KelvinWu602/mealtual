# Start a testing database on your host

1. Download the postgres database docker image.

```
docker pull postgres:18.1
```

2. Create docker volume to store the data

```
docker volume create mealtual_test_db_data
```

3. Start the docker container for the database

```
docker run --name mealtual_test_db \
    -e POSTGRES_PASSWORD=123456 \
    --mount source=mealtual_test_db_data,target=/var/lib/postgresql \
    -p 5432:5432 \
    -d \
    postgres:18.1
```

4. Download postgres client

### Windows

```
# Follow the instruction at: https://www.postgresql.org/download/windows/
Download Version 18.1
```

### MacOS

```
brew install libpq
```

5. Create database and admin user

```
psql --host localhost --username postgres -W -f 001_create_user_and_db.sql
Password: 123456
```

6. Create database tables

```
psql -d mealtual --host localhost --username mealtual_admin -W -f 002_create_tables.sql
Password: temp
```

7. Check table exists

```
psql -d mealtual --host localhost --username mealtual_admin -W 
Password: temp

\d app.*
\q
```