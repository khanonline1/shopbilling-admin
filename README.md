# ShopBilling Admin

Frontend only. Connect main to a dedicated Netlify site. Set SHOPBILLING_ADMIN_API_ORIGIN to the HTTPS origin of the Droplet admin service without a trailing slash. The build generates a same-origin /api/* proxy and publishes dist.

Before login, configure ADMIN_PUBLIC_ORIGIN on the admin service to match the Netlify production site origin. The backend Compose file currently derives it from ADMIN_DOMAIN and needs a separate frontend origin override. Keep the API protected. The current Caddy IP allowlist sees proxy addresses, so configure trusted proxy access and enforce administrator access restrictions before going live. Verify OTP, session cookies, CSRF and logout. Keep credentials and signing keys on the server.
