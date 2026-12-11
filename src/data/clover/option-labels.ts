import type { ModifierGroup } from "@/data/catalog-types";

type Labels = readonly [fr: string, en: string];

// Use Clover group IDs because two required groups are both called "Sauce incluse".
// These are customer-facing labels only. Keep the order and all ordering data intact.
const headings = new Map<string, Labels>([
  ["VANFRZKG1303G", ["Garniture des samoussas", "Samosa filling"]],
  ["K79K8NDH2RTRY", ["Garniture du pâté jamaïcain", "Jamaican patty filling"]],
  ["N84C8F17JSQZW", ["Garniture des empanadas", "Empanada filling"]],
  ["ZEH88VN7CP1ST", ["Duo avec breuvage", "Duo with a drink"]],
  ["3QY9F5VJ8QFNP", ["Trio avec petite frite et breuvage", "Trio with small fries and a drink"]],
  [
    "R7GHZXQY7WSFM",
    ["Combo avec petite poutine et breuvage", "Combo with a small poutine and a drink"],
  ],
  ["DERFQQSGS4SK6", ["Breuvages en extra", "Extra drinks"]],
  ["PHM7GRQTSRGAR", ["Sauces en extra", "Extra sauces"]],
  ["E6MW3E92F268E", ["Sauces en extra", "Extra sauces"]],
  ["5W6F9RB416EME", ["Condiments en extra", "Extra condiments"]],
  ["55YCF2CM617TY", ["Brochettes", "Skewers"]],
  ["AEP3AXKPSEH42", ["Vinaigrettes", "Salad dressings"]],
  ["5FM98KSW8ET6P", ["Salades", "Salads"]],
  ["918HKW3M2BK9W", ["2 breuvages inclus", "2 drinks included"]],
  ["4KZKYQJP8AF22", ["Souvlaki", "Souvlaki"]],
  ["K1KD4DZPQDVA8", ["Souvlaki", "Souvlaki"]],
  ["HETG9QPZG95V4", ["Format de l’assiette", "Plate size or style"]],
  ["EQ6FJA7SN0N7E", ["Sauce du souvlaki", "Souvlaki sauce"]],
  ["NNPMNAZH32V40", ["Vinaigrette", "Salad dressing"]],
  ["BR6SF6T10WX78", ["Salade", "Salad"]],
  ["RS3NN0Y2M18DR", ["Viande en extra", "Extra meat"]],
  ["RN65756R3EDRG", ["Format des frites", "Fries size"]],
]);

const choices = new Map<string, Labels>([
  ["Legume", ["Légumes", "Vegetable"]],
  ["Poulet", ["Poulet", "Chicken"]],
  ["Boeuf", ["Bœuf", "Beef"]],
  ["Bouteille d’eau", ["Bouteille d’eau", "Bottled water"]],
  ["7up", ["7UP", "7UP"]],
  ["Coca-cola / Coke", ["Coca-Cola", "Coca-Cola"]],
  ["Coca-Cola / Coke", ["Coca-Cola", "Coca-Cola"]],
  ["Coca Cola", ["Coca-Cola", "Coca-Cola"]],
  ["Crush Raisin", ["Crush au raisin", "Grape Crush"]],
  ["Extra crème sûre", ["Crème sure en extra", "Extra sour cream"]],
  ["Extra salsa", ["Salsa en extra", "Extra salsa"]],
  ["Bbq", ["BBQ", "BBQ"]],
  ["Miel et Ail", ["Miel et ail", "Honey garlic"]],
  ["Moutarde et Miel", ["Moutarde et miel", "Honey mustard"]],
  ["Épicée", ["Épicée", "Spicy"]],
  ["Aigre Douce", ["Aigre-douce", "Sweet and sour"]],
  ["Brochette de Poulet", ["Brochette de poulet", "Chicken skewer"]],
  ["(2) Brochette de Poulet", ["2 brochettes de poulet", "2 chicken skewers"]],
  ["Brochette de Porc", ["Brochette de porc", "Pork skewer"]],
  ["(2) Brochette de Porc", ["2 brochettes de porc", "2 pork skewers"]],
  ["Aucune sauce", ["Sans sauce", "No sauce"]],
  ["César", ["César", "Caesar"]],
  ["Italienne", ["Italienne", "Italian"]],
  ["Grecque", ["Grecque", "Greek"]],
  ["Française", ["Française", "French"]],
  ["Maison", ["Maison", "House"]],
  ["Salade Maison", ["Salade maison", "House salad"]],
  ["Salade César", ["Salade César", "Caesar salad"]],
  ["Salade Grecque", ["Salade grecque", "Greek salad"]],
  ["Extra Sauce BBQ", ["Sauce BBQ en extra", "Extra BBQ sauce"]],
  ["Extra Sauce Piquante", ["Sauce piquante en extra", "Extra hot sauce"]],
  ["Extra Sauce Aigre Douce", ["Sauce aigre-douce en extra", "Extra sweet and sour sauce"]],
  ["Extra Sauce Moutarde Miel", ["Sauce moutarde et miel en extra", "Extra honey mustard sauce"]],
  ["Extra Sauce Ail et Miel", ["Sauce à l’ail et au miel en extra", "Extra honey garlic sauce"]],
  ["Souvlaki Poulet", ["Souvlaki au poulet", "Chicken souvlaki"]],
  ["Souvlaki Porc", ["Souvlaki au porc", "Pork souvlaki"]],
  ["(1) Souvlaki", ["1 souvlaki", "1 souvlaki"]],
  ["(2) Souvlaki", ["2 souvlakis", "2 souvlakis"]],
  ["Assiette Pita", ["Assiette pita", "Pita plate"]],
  ["Assiette Duo", ["Assiette duo", "Duo plate"]],
  ["Sauce à l’Ail", ["Sauce à l’ail", "Garlic sauce"]],
  ["Sauce Tzatziki", ["Tzatziki", "Tzatziki"]],
  ["Extra souvlaki porc", ["Souvlaki au porc en extra", "Extra pork souvlaki"]],
  ["Extra souvlaki poulet", ["Souvlaki au poulet en extra", "Extra chicken souvlaki"]],
  ["Extra viande tacos", ["Viande à tacos en extra", "Extra taco meat"]],
  ["Petite", ["Petite", "Small"]],
  ["Moyenne", ["Moyenne", "Medium"]],
  ["Grande", ["Grande", "Large"]],
]);

function optionLabels(group: string, name: string): Labels | undefined {
  if (name === "Aucune sauce" && (group === "NNPMNAZH32V40" || group === "AEP3AXKPSEH42"))
    return ["Sans vinaigrette", "No dressing"];
  const key = name.replaceAll("'", "’");
  const match = /^(Petite Frite|Petite Poutine) \+ (.+)$/.exec(key);
  if (!match) return choices.get(key);
  const drink = match[2]!;
  const [fr, en] = choices.get(drink) ?? [drink, drink];
  return match[1] === "Petite Frite"
    ? [`Petite frite + ${fr}`, `Small fries + ${en}`]
    : [`Petite poutine + ${fr}`, `Small poutine + ${en}`];
}

export function labelMenuGroup(group: ModifierGroup): ModifierGroup {
  const titles = headings.get(group.id);
  if (!titles) return group;
  return {
    ...group,
    labelFr: titles[0],
    labelEn: titles[1],
    choices: group.choices.map((choice) => {
      const names = optionLabels(group.id, choice.labelFr);
      return names ? { ...choice, labelFr: names[0], labelEn: names[1] } : choice;
    }),
  };
}
