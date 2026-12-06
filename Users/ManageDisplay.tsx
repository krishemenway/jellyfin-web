import * as React from "react";
import { Computed } from "@residualeffect/reactor";
import { useObservable } from "@residualeffect/rereactor";
import { PageTitle } from "Common/PageTitle";
import { SettingsNavigation } from "Users/SettingsNavigation";
import { Layout } from "Common/Layout";
import { SelectFieldEditor } from "Common/SelectFieldEditor";
import { ThemeService } from "Themes/ThemeService";
import { FieldLabel } from "Common/FieldLabel";
import { Form } from "Common/Form";
import { EditableField, IEditableField } from "Common/EditableField";
import { Theme } from "Themes/Theme";
import { Button } from "Common/Button";
import { useIsBusy } from "Common/Loading";
import { Settings, SettingsStore } from "Users/SettingsStore";
import { LoadingIcon } from "CommonIcons/LoadingIcon";
import { PageWithNavigation } from "PageWithNavigation";
import { SettingsIcon } from "Users/SettingsIcon";

class ManageDisplayService {
	constructor() {
		this.Theme = ThemeService.Instance.ThemeField;

		this.AllFields = [
			this.Theme,
		];

		this.HasChanged = new Computed(() => this.AllFields.some((f) => f.HasChanged.Value));
	}

	public Save(settings: Settings): void {
		const updatedValues: Record<string, string> = {
			"AppTheme": this.Theme.Current.Value.Name,
		};

		SettingsStore.Instance.SaveSettings("usersettings", settings.CreateSaveRequestWithChanges(updatedValues), () => {
			SettingsStore.Instance.LoadSettings("usersettings", () => {
				this.Theme.OnSaved();
			});
		});
	}

	public Reset(): void {
		this.Theme.Revert();
	}

	public HasChanged: Computed<boolean>;
	public Theme: EditableField<Theme>;

	private AllFields: IEditableField[];

	static get Instance(): ManageDisplayService {
		return this._instance ?? (this._instance = new ManageDisplayService());
	}

	private static _instance: ManageDisplayService;
}

export const ManageDisplay: React.FC = () => {
	React.useEffect(() => {
		return () => { ManageDisplayService.Instance.Reset(); }
	}, []);

	return (
		<PageWithNavigation icon={<SettingsIcon />} content={(_1, _2, settings) => (
			<SettingsNavigation direction="column">
				<PageTitle text={{ Key: "Display" }} />
				<ManageDisplayForm settings={settings} />
			</SettingsNavigation>
		)} />
	);
};

const ManageDisplayForm: React.FC<{ settings: Settings }> = ({ settings }) => {
	const isSaving = useIsBusy(SettingsStore.Instance.SaveSettingsResult);
	const hasChanged = useObservable(ManageDisplayService.Instance.HasChanged);

	return (
		<Form direction="column" maxWidth="60rem" onSubmit={() => ManageDisplayService.Instance.Save(settings)}>
			<Layout direction="column" gap="2rem" maxWidth="20rem">
				<Layout direction="column" gap=".5rem">
					<FieldLabel field={ManageDisplayService.Instance.Theme} />
					<SelectFieldEditor
						field={ManageDisplayService.Instance.Theme}
						allOptions={ThemeService.Instance.AllThemes}
						getLabel={(t) => t.Name}
						getValue={(t) => t}
						getKey={t => t.Name}
						grow px=".5em" py=".5em"
					/>
				</Layout>
			</Layout>

			<Layout direction="row" gap="1rem" justifyContent="end">
				<Button
					type="submit" label="Save"
					px=".5em" py=".5em" justifyContent="center"
					disabled={isSaving || !hasChanged} icon={isSaving ? <LoadingIcon /> : undefined}
				/>
			</Layout>
		</Form>
	)
}
