export function providerConfigured(){return Boolean(process.env.AD_PROVIDER&&process.env.AD_PROVIDER_SECRET)}
export function verifyRewardCallback(payload,signature){return false}
