# phylo - my own writing place

`phylo` is a little side project started a bit of time ago but for now its not finished. This project is meant to be a little journal like app that allows you to write whatever thoughts you have in a nice markdown format (editor + preview is quite primitive).

This app has been a little side project with no real idea behind it and it all came along the way

## setup

### backend

```bash
cd backend
mvn spring-boot:run
```

before that tho you need a mysql database. run the schema file:

```bash
mysql -u root -p < phylo.sql
```

then copy `backend/src/main/resources/application.properties.template` to `backend/src/main/resources/application.properties` and fill in your database credentials.

### frontend

```bash
cd frontend
npm install
npm run dev
```

### design

The design is very simple, all writings are a folder inside `C:\phylo` path, every folder the users (every folder is a separate user that is signed up), and in every folder there is `FILE.md` which is the file itself. Such design might allow for images locally saved to be displayed.
