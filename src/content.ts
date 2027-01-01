export const languageCount = 30;
export const emphasis = `${languageCount} languages`;
export const title = `Versalo | Shopify Store Translation in ${emphasis}`;
export const description =
  `Translate your Shopify store into ${emphasis} in one click.`;
export const plan = { id: "starter", price: 19, currency: "USD" } as const;
export const benefits = [
  {
    icon: "bolt",
    title: "Launch in one click",
    copy: `Start all ${languageCount} translations at once, without setting up each language separately.`,
  },
  {
    icon: "book",
    title: "Make every detail clear",
    copy: "Help shoppers understand the fabric, fit and care instructions in their own language.",
  },
  {
    icon: "bag",
    title: "Guide shoppers to the cart",
    copy: "Translate actions like “Add to cart” so shoppers know exactly what to do next.",
  },
] as const;
export const samples = [
  {
    lang: "en",
    label: "English",
    name: "Linen shirt",
    action: "Add to cart",
    detail: "Sky blue",
  },
  {
    lang: "fr",
    label: "Français",
    name: "Chemise en lin",
    action: "Ajouter au panier",
    detail: "Bleu ciel",
  },
] as const;
if (
  benefits.length !== 3 ||
  benefits.some(({ title, copy }) => !title.trim() || !copy.trim()) ||
  samples.some((sample) => Object.values(sample).some((value) => !value.trim()))
) {
  throw new Error("Provide complete benefit and preview copy.");
}
