import * as React from "react";
import { MultiSelectEditor } from "Common/SelectFieldEditor";
import { Layout } from "Common/Layout";
import { FilterDisplayConfig, IFilterModel, ItemFilterType } from "ItemList/ItemFilterType";
import { SortByString } from "Common/ArrayPrototype";
import { EditableField, IEditableField } from "Common/EditableField";
import { BaseItemDto } from "@jellyfin/sdk/lib/generated-client";
import { Computed } from "@residualeffect/reactor";
import { ToggleSwitch } from "Common/ToggleSwitch";
import { CircleCheckmarkIcon } from "CommonIcons/CircleCheckmarkIcon";
import { CircleSlashIcon } from "CommonIcons/CircleSlashIcon";
import { TranslatedText } from "Common/TranslatedText";

export const FilterByArtist: ItemFilterType = {
	FilterType: "FilterByArtist",
	Label: "Artists",
	CreateModel: (data) => new FilterByArtistModel(data as FilterByArtistData),
};

export interface FilterByArtistData {
	Type: "FilterByArtist";
	ContainsArtists: string[];
	Inverse: boolean;
}

export class FilterByArtistModel implements IFilterModel {
	constructor(data?: FilterByArtistData) {
		this.ContainsArtists = new EditableField<string[]>("ContainsArtists", data?.ContainsArtists ?? []);
		this.Inverse = new EditableField<boolean>("Inverse", data?.Inverse ?? false);

		this.Display = new Computed(() => this.DisplayConfig());
		this.Filter = new Computed(() => (item: BaseItemDto) => this.FilterFunc(item));
		this.AllFields = new Computed(() => [this.ContainsArtists, this.Inverse]);
	}

	public CreateRequest(): FilterByArtistData {
		return {
			Type: "FilterByArtist",
			ContainsArtists: this.ContainsArtists.Current.Value,
			Inverse: this.Inverse.Current.Value,
		};
	}

	public Editor(items: BaseItemDto[]): React.ReactNode {
		return <ArtistEditor containsArtistsField={this.ContainsArtists} inverseField={this.Inverse} items={items} />
	}

	private FilterFunc(item: BaseItemDto): boolean {
		const artistsToCheckFor = this.ContainsArtists.Current.Value;
		const inverse = this.Inverse.Current.Value;

		return artistsToCheckFor.some((t) => item.Artists?.includes(t)) !== inverse;
	}

	private DisplayConfig(): FilterDisplayConfig|undefined {
		return {
			Field: { Key: FilterByArtist.Label },
			Operation: { Key: this.Inverse.Current.Value ? "NotContainFilterDisplay" : "ContainsFilterDisplay", KeyProps: [this.ContainsArtists.Current.Value.join(",")] },
		};
	}

	public Key: string = self.crypto.randomUUID().toString();
	public FilterType = FilterByArtist;
	public Display: Computed<FilterDisplayConfig|undefined>;
	public Filter: Computed<(item: BaseItemDto) => boolean>;
	public AllFields: Computed<IEditableField[]>;

	private ContainsArtists: EditableField<string[]>;
	private Inverse: EditableField<boolean>;
}

const ArtistEditor: React.FC<{ containsArtistsField: EditableField<string[]>; inverseField: EditableField<boolean>; items: BaseItemDto[]; }> = ({ containsArtistsField, inverseField, items }) => {
	const artists = React.useMemo(() => items.selectMany(i => i.Artists ?? []).distinct().sort(SortByString(s => s)), [items]);

	return (
		<>
			<Layout direction="row" gap="1em">
				<TranslatedText textKey={FilterByArtist.Label} elementType="div" layout={{ fontSizeREM: 1.2 }} />
			</Layout>

			<Layout direction="row" justifyContent="stretch" gap=".5rem">
				<ToggleSwitch field={inverseField} enabledIcon={<CircleSlashIcon />} disabledIcon={<CircleCheckmarkIcon />} alignItems="center" justifyContent="center" px=".5em" />
				<MultiSelectEditor field={containsArtistsField} allOptions={artists} getValue={(artist) => artist} getLabel={(artist) => artist} />
			</Layout>
		</>
	);
};
