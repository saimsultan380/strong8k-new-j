/**
 * Official Strong 8K IPTV WhatsApp integration (+447848476242).
 * Every pre-filled message is short, direct, and includes the website brand name,
 * selected tier (Standard / Premium), duration, and 15% discounted rate.
 */

export const WHATSAPP_NUMBER_RAW = "447848476242";
export const WHATSAPP_NUMBER_DISPLAY = "+44 7848 476242";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINKS = {
  floating: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I'd like to get started with Strong 8K."
  ),

  /* Standard Plans (15% OFF applied to £10 / £20 / £30 / £50) */
  standard1Month: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 1 Month plan with 15% off (£8.50, regular £10)."
  ),
  standard3Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 3 Months plan with 15% off (£17, regular £20)."
  ),
  standard6Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 6 Months plan with 15% off (£25.50, regular £30)."
  ),
  standard12Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 12 Months plan with 15% off (£42.50, regular £50)."
  ),

  /* Premium Plans (15% OFF applied to £15 / £30 / £50 / £80) */
  premium1Month: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Premium 1 Month plan with 15% off (£12.75, regular £15)."
  ),
  premium3Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Premium 3 Months plan with 15% off (£25.50, regular £30)."
  ),
  premium6Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Premium 6 Months plan with 15% off (£42.50, regular £50)."
  ),
  premium12Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Premium 12 Months plan with 15% off (£68, regular £80)."
  ),

  /* Backwards-compatible aliases */
  plan1Month: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 1 Month plan with 15% off (£8.50, regular £10)."
  ),
  plan3Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 3 Months plan with 15% off (£17, regular £20)."
  ),
  plan6Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 6 Months plan with 15% off (£25.50, regular £30)."
  ),
  plan12Months: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want the Standard 12 Months plan with 15% off (£42.50, regular £50)."
  ),

  buyNow: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want to buy a Strong 8K IPTV subscription with 15% off."
  ),
  freeTrial: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, please send my 24-hour free trial."
  ),
  whatsapp: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I need help choosing between Standard and Premium plans."
  ),
  contact: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I have a question about your IPTV service."
  ),
  resellerContact: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want details about the Strong 8K Reseller Panel."
  ),
  reseller120: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want to buy the 120 Credits Strong 8K Reseller Panel."
  ),
  reseller240: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want to buy the 240 Credits Strong 8K Reseller Panel."
  ),
  reseller600: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want to buy the 600 Credits Strong 8K Reseller Panel."
  ),
  reseller1200: buildWhatsAppUrl(
    "Hi Strong 8K IPTV, I want to buy the 1,200 Credits Strong 8K Reseller Panel."
  ),
} as const;
