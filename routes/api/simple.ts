import { defineEventHandler } from 'h3';

export default defineEventHandler(async (event) => {
  return {
    message: "Simple API route works!",
    timestamp: new Date().toISOString()
  };
});
