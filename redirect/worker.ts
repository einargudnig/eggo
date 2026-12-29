/** Eggó is retired: every address on eggo.is goes to the personal site. */
const SITE = "https://einargudni.com";
const WORK_PATHS = new Set(["/verk", "/en/verk"]);

export default {
  fetch: (request: Request) => {
    const path = new URL(request.url).pathname.replace(/\/+$/, "");
    return Response.redirect(WORK_PATHS.has(path) ? `${SITE}/use-cases` : `${SITE}/`, 301);
  },
};
