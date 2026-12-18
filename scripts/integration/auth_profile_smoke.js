#!/usr/bin/env node
/*
  Integration smoke test for auth + profile endpoints.
  Usage:
    - Copy `.env.example` to `.env` and set TEST_EMAIL and TEST_PASSWORD for a test account on the backend.
    - Run: node scripts/integration/auth_profile_smoke.js

  This script is intentionally simple and non-destructive. It does not modify live data.
*/

const axios = require('axios');
require('dotenv').config({path: '.env'});

const API_URL = process.env.API_URL || 'https://www.shareuptime.com';
const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;

if (!TEST_EMAIL || !TEST_PASSWORD) {
  console.error(
    'Please set TEST_EMAIL and TEST_PASSWORD in your .env (see .env.example)',
  );
  process.exit(2);
}

async function run() {
  try {
    console.log('API_URL=', API_URL);
    const client = axios.create({baseURL: API_URL, timeout: 10000});

    console.log('Logging in...');
    const loginRes = await client.post('/auth/login', {
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
    });
    if (loginRes.status !== 200) {
      console.error('Login failed', loginRes.status, loginRes.data);
      process.exit(3);
    }
    const token =
      loginRes.data?.token ||
      loginRes.data?.accessToken ||
      loginRes.data?.data?.token;
    if (!token) {
      console.error('No token returned by login response:', loginRes.data);
      process.exit(4);
    }
    console.log('Login OK — token received (redacted)');

    const authClient = axios.create({
      baseURL: API_URL,
      headers: {Authorization: `Bearer ${token}`},
      timeout: 10000,
    });

    console.log('Fetching profile (/users/me)');
    const profileRes = await authClient.get('/users/me');
    if (profileRes.status !== 200) {
      console.error('Profile fetch failed', profileRes.status, profileRes.data);
      process.exit(5);
    }

    console.log('Profile fetched OK. Summary:');
    const profile = profileRes.data;
    console.log({
      id: profile?.id || profile?.userId || profile?._id,
      email: profile?.email || profile?.user?.email,
    });
    console.log('Integration smoke test succeeded.');
    process.exit(0);
  } catch (err) {
    if (err.response) {
      console.error(
        'Request failed with status',
        err.response.status,
        err.response.data,
      );
    } else {
      console.error('Request failed:', err.message);
    }
    process.exit(10);
  }
}

run();
