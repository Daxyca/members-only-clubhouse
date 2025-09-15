import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import bcrypt from 'bcryptjs';
import { getUser, getUserById } from '../db/queries.js';

const strategy = new LocalStrategy(async (username, password, done) => {
  try {
    const { rows } = await getUser(username);
    const user = rows[0];
    if (!user) {
      return done(null, false);
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (isValid === true) {
      console.log("isValid", isValid);
      return done(null, user);
    } else {
      console.log("isValid", isValid);
      return done(null, false);
    }
  } catch(err) {
    return done(err);
  }
});

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await getUserById(id);
    const user = rows[0];
    done(null, user);
  } catch(err) {
    done(err);
  }
});

passport.use(strategy);
