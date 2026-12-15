const baseTranslations: Record<string, any> = {
  en: {
    pageTitle: "GrowthFlow | Websites & Automated Booking for Local Businesses",
  },
  fr: {
    pageTitle: "GrowthFlow | Sites web et réservation automatisée pour entreprises locales",
  },
};

function createSafeNode(target: any, fallbackLabel = ""): any {
  const fn = (prop: string | symbol) => {
    if (prop === Symbol.toPrimitive || prop === "toString" || prop === "valueOf") {
      return () => fallbackLabel;
    }
    if (typeof prop === "string") {
      if (target && typeof target === "object" && prop in target) {
        const val = target[prop];
        if (val === null || val === undefined) return fallbackLabel;
        if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
          return val;
        }
        return createSafeNode(val, prop);
      }
      return createSafeNode({}, prop);
    }
    return undefined;
  };

  return new Proxy(
    function () {} as any,
    {
      get(_obj, prop) {
        return fn(prop);
      },
      apply(_target, _thisArg, args) {
        if (typeof target === "function") {
          return target(...args);
        }
        return fallbackLabel;
      },
      has(_obj, prop) {
        return typeof prop === "string";
      },
      ownKeys() {
        return target && typeof target === "object" ? Object.keys(target) : [];
      },
      getOwnPropertyDescriptor(_obj, prop) {
        if (typeof prop === "string") {
          return { enumerable: true, configurable: true };
        }
        return undefined;
      },
    }
  );
}

export const TRANSLATIONS: Record<string, any> = new Proxy(baseTranslations, {
  get(obj, prop: string) {
    if (prop in obj) {
      return createSafeNode(obj[prop], "");
    }
    return createSafeNode(obj.en, "");
  },
});

export const BUSINESS_INFO: Record<string, any> = createSafeNode(
  {
    name: "GrowthFlow",
    email: "edouardscorteanu@gmail.com",
    phone: "+14388133482",
    location: "Montreal, QC",
    referralDiscount: "5%",
  },
  "GrowthFlow"
);
