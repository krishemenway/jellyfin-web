import { ItemGroupByType } from "ItemList/ItemGroupByType";

export const GroupByAuthor: ItemGroupByType = {
	GroupByType: "Author",
	TypeLabel: { Key: "Author" },
	FindKey: (item) => item.People?.filter((p) => p.Type === "Author")?.map((p) => p.Name!)?.defaultWhenEmpty(["N/A"]) ?? ["N/A"],
};
