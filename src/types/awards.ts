import type { AwardCategory } from "@/types/homepage";

export interface AwardPrize {
  amount: string;
  label: string;
}

export interface AwardCategoryDetail extends AwardCategory {
  id: string;
  quantity: number;
  quantityUnit: string;
  fullDescription: string;
  prizes: AwardPrize[];
}
