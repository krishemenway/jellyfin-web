import * as React from "react";
import { BaseItemKindService } from "Items/BaseItemKindService";
import { CollectionTypeService } from "Collections/CollectionTypeService";
import { BookIcon } from "Books/BookIcon";
import { getItemsApi } from "@jellyfin/sdk/lib/utils/api/items-api";
import { ServerService } from "Servers/ServerService";
import { BaseItemKind, ItemSortBy } from "@jellyfin/sdk/lib/generated-client/models";
import { FilterByGenre } from "ItemList/ItemFilterTypes/FilterByGenre";
import { FilterByName } from "ItemList/ItemFilterTypes/FilterByName";
import { FilterByHasPlayed } from "ItemList/ItemFilterTypes/FilterByHasPlayed";
import { FilterByContinueWatching } from "ItemList/ItemFilterTypes/FilterByContinueWatching";
import { FilterByIsFavorite } from "ItemList/ItemFilterTypes/FilterByIsFavorite";
import { FilterByProductionYear } from "ItemList/ItemFilterTypes/FilterByProductionYear";
import { FilterByStudio } from "ItemList/ItemFilterTypes/FilterByStudio";
import { FilterByTag } from "ItemList/ItemFilterTypes/FilterByTag";
import { FilterByType } from "ItemList/ItemFilterTypes/FilterByType";
import { FilterByMissingField } from "ItemList/ItemFilterTypes/FilterByMissingField";
import { SortByName } from "ItemList/ItemSortTypes/SortByName";
import { SortByCommunityRating } from "ItemList/ItemSortTypes/SortByCommunityRating";
import { SortByOfficialRating } from "ItemList/ItemSortTypes/SortByOfficialRating";
import { SortByCriticRating } from "ItemList/ItemSortTypes/SortByCriticRating";
import { SortByDateCreated } from "ItemList/ItemSortTypes/SortByDateCreated";
import { SortByDatePlayed } from "ItemList/ItemSortTypes/SortByDatePlayed";
import { SortByPlayCount } from "ItemList/ItemSortTypes/SortByPlayCount";
import { SortByPremiereDate } from "ItemList/ItemSortTypes/SortByPremiereDate";
import { SortByRuntime } from "ItemList/ItemSortTypes/SortByRuntime";
import { SortByRandom } from "ItemList/ItemSortTypes/SortByRandom";
import { GroupByAuthor } from "ItemList/ItemGroupByTypes/GroupByAuthor";
import { GroupByActor } from "ItemList/ItemGroupByTypes/GroupByActor";
import { GroupByGenre } from "ItemList/ItemGroupByTypes/GroupByGenre";
import { GroupByStudio } from "ItemList/ItemGroupByTypes/GroupByStudio";
import { GroupByPremiereDecade } from "ItemList/ItemGroupByTypes/GroupByPremiereDecade";
import { GroupByPremiereYear } from "ItemList/ItemGroupByTypes/GroupByPremiereYear";

export const BookService: BaseItemKindService = {
	kind: "Book",
	findIcon: (props) => <BookIcon {...props} />,
	filterOptions: [
		FilterByName,
		FilterByHasPlayed,
		FilterByContinueWatching,
		FilterByIsFavorite,
		FilterByProductionYear,
		FilterByStudio,
		FilterByTag,
		FilterByGenre,
		FilterByType,
		FilterByMissingField,
	],
	sortOptions: [
		SortByName,
		SortByCommunityRating,
		SortByOfficialRating,
		SortByCriticRating,
		SortByDateCreated,
		SortByDatePlayed,
		SortByPlayCount,
		SortByPremiereDate,
		SortByRuntime,
		SortByRandom,
	],
	groupByTypes: [
		GroupByAuthor,
		GroupByActor,
		GroupByGenre,
		GroupByStudio,
		GroupByPremiereDecade,
		GroupByPremiereYear,
	],
};

export const BookCollectionService: CollectionTypeService = {
	type: "books",
	loadList: (a, libraryId) => getItemsApi(ServerService.Instance.CurrentApi).getItems({ parentId: libraryId, fields: ["DateCreated", "People"], sortBy: [ItemSortBy.SortName], recursive: true }, { signal: a.signal }).then((response) => response.data.Items ?? []),
	listTypes: [BaseItemKind.AudioBook, BaseItemKind.Book],
	listUrl: (libraryId) => `/Books/${libraryId}`,
	findIcon: (props) => <BookIcon {...props} />,
};
