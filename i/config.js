// Untilix 1.4 invite page settings, GitHub Pages mode (https://untilix-app.github.io/untilix/i/).
// Not secret: everything here is public on the page. No key is needed: invite-preview runs
// without sign-in and allows this page's origin (CORS, supabase/functions/_shared/server.ts).
window.UNTILIX_INVITE = {
  // GitHub Pages has no server, so the page asks the Supabase function itself.
  previewUrl: 'https://aghqzqaevlzcpxfwjynx.supabase.co/functions/v1/invite-preview',
  // Empty until the Singular link exists: "Get the app" then goes straight to the store.
  // When it exists, put it here too (deep link + deferred deep link on); the page adds _dl / _ddl.
  singularLink: '',
  appStoreUrl: 'https://apps.apple.com/app/id6819263975',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.indieapps.daysuntil',
};
