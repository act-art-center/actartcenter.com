// Serve the same static XML and stable GUIDs without redirecting readers.
export const dynamic = "force-static";
export { GET } from "../blog/rss.xml/route";