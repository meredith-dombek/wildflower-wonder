import { notFound } from "next/navigation";
import { showAdminUI } from "../../keystatic.config";
import KeystaticApp from "./keystatic";

// The admin page. Off (a 404) on the published site until Step 7 adds signing in with GitHub.
export default function AdminLayout() {
  if (!showAdminUI) notFound();
  return <div data-admin><KeystaticApp /></div>; // data-admin: globals.css hides the site header and footer here
}
