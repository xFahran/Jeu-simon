import session from "express-session";
import connectSqlite3 from "connect-sqlite3";

const SQLiteStore = connectSqlite3(session);

export const sessionMiddleware = session({
  store: new (SQLiteStore as any)({ db: "sessions.sqlite", dir: "./" }),
  secret: "change-this-secret",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 2 * 60 * 60 * 1000 },
});
