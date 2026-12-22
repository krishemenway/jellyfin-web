import { ItemGroupByType } from "ItemList/ItemGroupByType";

export const GroupByActor: ItemGroupByType = {
	GroupByType: "Actor",
	TypeLabel: { Key: "Actor" },
	FindKey: (item) => item.People?.filter((p) => p.Type === "Actor")?.map((p) => p.Name!)?.defaultWhenEmpty(["N/A"]) ?? ["N/A"],
};
