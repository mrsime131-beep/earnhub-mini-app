# EarnHub Pro — Complete Telegram Mini App

This package contains the complete frontend, serverless API structure, admin authorization, referral/earning/wallet UI, theme controls and production configuration in one project.

Admin ID is preconfigured in `.env.example` as `7681573669`.

## Deploy
1. Upload this entire folder to GitHub.
2. Import the repository into Vercel.
3. Add every variable from `.env.example` to Vercel Environment Variables.
4. Redeploy.
5. Set the Telegram bot Web App URL to the Vercel deployment.

## Production note
Rewards, withdrawals, ad callbacks and balances must be verified on the server and stored in a real database. The frontend never decides whether an ad was actually completed.
