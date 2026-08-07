import express from "express";

/**
 * Create the initial Express application.
 *
 * @returns {import("express").Express} Configured Express application.
 */
export function createApp() {
  const app = express();

  app.get("/", (request, response) => {
    response.status(200).send("Express starter application");
  });

  return app;
}