import { caseCategories, createCaseViewModel } from "./case-adapter";
import type { CaseCategoryOption, CaseViewModel } from "./case-model";
import type { WordPressCatalog } from "./wordpress-source";
import portfolio from "./portfolio.json";

export interface CaseCatalog { cases: CaseViewModel[]; categories: CaseCategoryOption[]; }

const saved = portfolio as WordPressCatalog;
const catalog: CaseCatalog = {
  categories: saved.categories,
  cases: saved.cases.map(({ categoryTerms, ...data }) =>
    createCaseViewModel(data, { categories: categoryTerms })
  )
};

export async function getCaseCatalog(): Promise<CaseCatalog> {
  return catalog;
}

export async function getCases(): Promise<CaseViewModel[]> {
  return (await getCaseCatalog()).cases;
}

export async function getFeaturedCases(limit = 4): Promise<CaseViewModel[]> {
  return (await getCases()).filter((item) => item.featured).slice(0, limit);
}

export function getAvailableCaseCategories(cases: readonly CaseViewModel[]) {
  return caseCategories.filter((category) => cases.some((item) => item.categories.includes(category.key)));
}
