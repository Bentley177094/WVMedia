/* Willow Vale Media: site settings. Edit these before going live. */
window.WVM_CONFIG = {
  // Fallback address for the "open an email draft" option.
  email: "hello@willowvalemedia.com",

  // SUPABASE (recommended): enquiries are saved to your database.
  // 1. Run supabase/schema.sql in the Supabase SQL Editor.
  // 2. In Supabase: Project Settings > API. Copy the Project URL and the
  //    "anon" / "publishable" key below. (Never paste the service_role key here.)
  supabaseUrl: "https://cnxfwpuflftkqxjavnde.supabase.co",
  supabaseAnonKey: "sb_publishable_i2xE19stS_heq3Did4bHEQ_uHShx3kr", // public key, safe in the browser

  // OPTIONAL alternative: a form-service URL (Formspree, Basin, Getform).
  // Ignored when Supabase is filled in.
  formEndpoint: "",

  // OPTIONAL: Stripe Payment Link URLs to show a "Pay securely" button.
  paymentLinks: { Sprout: "", Grove: "", Canopy: "" }
};
