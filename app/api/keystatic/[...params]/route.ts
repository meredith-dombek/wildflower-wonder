import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { showAdminUI } from "../../../../keystatic.config";

// Saves what the admin page writes into content/lesson-plans/. Off (404) on the published site, like the admin page.
const off = () => new Response(null, { status: 404 });
export const { GET, POST } = showAdminUI ? makeRouteHandler({ config }) : { GET: off, POST: off };
