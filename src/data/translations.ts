const baseTranslations: Record<string, any> = {
  en: {
    pageTitle: "GrowthFlow | Websites & Automated Booking for Local Businesses",
  },
  fr: {
    pageTitle: "GrowthFlow | Sites web et réservation automatisée pour entreprises locales",
  },
};

function createSafeObj(target: Record<string, any> = {}): any {
  return new Proxy(target, {
    get(obj, prop: string) {
      if (prop in obj) {
        const val = obj[prop];
        return val && typeof val === "object" ? createSafeObj(val) : val;
      }
      return createSafeObj({});
    },
  });
}

export const TRANSLATIONS: Record<string, any> = new Proxy(baseTranslations, {
  get(obj, prop: string) {
    if (prop in obj) {
      return createSafeObj(obj[prop]);
    }
    return createSafeObj({});
  },
});

export const BUSINESS_INFO: Record<string, any> = createSafeObj({
  name: "GrowthFlow",
  email: "edouardscorteanu@gmail.com",
  phone: "+14388133482",
  location: "Montreal, QC",
  referralDiscount: "5%",
});
