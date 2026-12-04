import * as React from "react";
import { BaseItemKindService } from "Items/BaseItemKindService";
import { MusicAlbumIcon } from "Music/MusicAlbumIcon";
import { ImageShape } from "Items/ItemImage";
import { FilterByName } from "ItemList/ItemFilterTypes/FilterByName";
import { FilterByIsFavorite } from "ItemList/ItemFilterTypes/FilterByIsFavorite";
import { FilterByHasPlayed } from "ItemList/ItemFilterTypes/FilterByHasPlayed";
import { FilterByProductionYear } from "ItemList/ItemFilterTypes/FilterByProductionYear";
import { SortByName } from "ItemList/ItemSortTypes/SortByName";
import { SortByDatePlayed } from "ItemList/ItemSortTypes/SortByDatePlayed";
import { SortByDateCreated } from "ItemList/ItemSortTypes/SortByDateCreated";
import { SortByCommunityRating } from "ItemList/ItemSortTypes/SortByCommunityRating";
import { SortByOfficialRating } from "ItemList/ItemSortTypes/SortByOfficialRating";
import { SortByPremiereDate } from "ItemList/ItemSortTypes/SortByPremiereDate";
import { SortByPlayCount } from "ItemList/ItemSortTypes/SortByPlayCount";
import { SortByRandom } from "ItemList/ItemSortTypes/SortByRandom";
import { SortByArtist } from "ItemList/ItemSortTypes/SortByArtist";
import { SortByAlbumArtist } from "ItemList/ItemSortTypes/SortByAlbumArtist";
import { FilterByArtist } from "ItemList/ItemFilterTypes/FilterByArtist";

export const MusicAlbumService: BaseItemKindService = {
	kind: "MusicAlbum",
	primaryShape: ImageShape.Square,
	findIcon: (props) => <MusicAlbumIcon {...props} />,
	findUrl: (item) => `/Music/Album/${item.Id}`,
	nameWithContext: (item) => `${item.AlbumArtist} - ${item.Name}`,
	sortOptions: [
		SortByName,
		SortByDatePlayed,
		SortByDateCreated,
		SortByCommunityRating,
		SortByOfficialRating,
		SortByPremiereDate,
		SortByPlayCount,
		SortByRandom,
		SortByArtist,
		SortByAlbumArtist,
	],
	filterOptions: [
		FilterByName,
		FilterByArtist,
		FilterByIsFavorite,
		FilterByHasPlayed,
		FilterByProductionYear,
	],
};
