const ACCESS_TOKEN_EXPIRY = '15m';
const REFRESH_TOKEN_EXPIRY = '7d';

export default {
  jwtSecret: process.env.JWT_SECRET || '1111',
  accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY || ACCESS_TOKEN_EXPIRY,
  refreshTokenExpiry: process.env.REFRESH_TOKEN_EXPIRY || REFRESH_TOKEN_EXPIRY,
};
