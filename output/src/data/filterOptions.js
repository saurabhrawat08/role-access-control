export const ROLE_OPTIONS = [
  "Branch Manager",
  "Relationship Manager",
  "Operations Officer",
  "Compliance Officer",
  "Customer Service Executive",
];

export const ACCESS_CONTROL_TYPE_OPTIONS = [
  "Field Level",
  "Record Level",
  "Object Level",
];

export const CASE_CATEGORY_OPTIONS = [
  "NRI",
  "Corporate",
  "Retail",
  "SME",
  "Priority Banking",
];

export const SUB_CATEGORY_BY_CATEGORY = {
  NRI: ["Address Update", "Name Update", "Phone Update", "KYC Update"],
  Corporate: ["Stop Check", "Cheque Book Request", "Account Closure"],
  Retail: ["Address Update", "Name Update", "Phone Update"],
  SME: ["Stop Check", "KYC Update", "Account Closure"],
  "Priority Banking": ["Address Update", "KYC Update", "Cheque Book Request"],
};

export function getSubCategoryOptions(categories) {
  if (!categories.length) {
    return [...new Set(Object.values(SUB_CATEGORY_BY_CATEGORY).flat())];
  }

  return [
    ...new Set(
      categories.flatMap(
        (category) => SUB_CATEGORY_BY_CATEGORY[category] ?? []
      )
    ),
  ];
}
