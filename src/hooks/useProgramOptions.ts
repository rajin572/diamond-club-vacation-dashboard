import { programLabel } from "@/Components/Dashboard/Shared/labels";
import { contentStores } from "@/data/site/contentStores";
import { ISelectOption, PassoverProgramId } from "@/types";

/** The three Passover programs of the website. */
export const useProgramOptions = (): ISelectOption[] =>
  contentStores.programs
    .useItems()
    .map((item) => ({ value: item._id, label: programLabel[item._id as PassoverProgramId] ?? String(item.values.title) }));
