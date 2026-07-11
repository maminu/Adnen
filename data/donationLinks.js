// Stripe Payment Links — no API keys or webhooks needed for this integration.
// Create each one in the Stripe Dashboard (Payment links > New), then paste the
// resulting https://buy.stripe.com/... URL into the matching env var in .env.
// Leave any of them blank while you're still setting up Stripe — the button
// will render disabled instead of linking to a broken URL.
//
// For the two "Choose Your Own Amount" options, tick "Customer can adjust
// amount" (and set a sensible min, e.g. £2) when creating that Payment Link
// in Stripe, so a single link covers any amount the donor enters.
// For the monthly options, create the Payment Link against a recurring
// (monthly) Price in Stripe rather than a one-time Price.

module.exports = {
  oneOff: [
    { label: '£10', url: process.env.STRIPE_LINK_ONEOFF_10 || '' },
    { label: '£25', url: process.env.STRIPE_LINK_ONEOFF_25 || '' },
    { label: '£50', url: process.env.STRIPE_LINK_ONEOFF_50 || '' },
    { label: '£100', url: process.env.STRIPE_LINK_ONEOFF_100 || '' },
    { label: 'Choose Your Own Amount', url: process.env.STRIPE_LINK_ONEOFF_CUSTOM || '', custom: true },
  ],
  monthly: [
    { label: '£5/month', url: process.env.STRIPE_LINK_MONTHLY_5 || '' },
    { label: '£10/month', url: process.env.STRIPE_LINK_MONTHLY_10 || '' },
    { label: '£20/month', url: process.env.STRIPE_LINK_MONTHLY_20 || '' },
    { label: '£30/month', url: process.env.STRIPE_LINK_MONTHLY_30 || '' },
    { label: 'Choose Your Own Monthly Amount', url: process.env.STRIPE_LINK_MONTHLY_CUSTOM || '', custom: true },
  ],
};
