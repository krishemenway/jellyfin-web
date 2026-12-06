import * as React from "react";
import { AxiosError } from "axios";
import { EditableField } from "Common/EditableField";
import { TextField } from "Common/TextField";
import { Form } from "Common/Form";
import { Button } from "Common/Button";
import { Receiver } from "Common/Receiver";
import { getUserApi } from "@jellyfin/sdk/lib/utils/api/user-api";
import { ServerService } from "Servers/ServerService";
import { FieldLabel } from "Common/FieldLabel";
import { Layout } from "Common/Layout";
import { PageTitle } from "Common/PageTitle";
import { Loading } from "Common/Loading";
import { LoadingIcon } from "CommonIcons/LoadingIcon";
import { SettingsNavigation } from "Users/SettingsNavigation";
import { TranslatedText } from "Common/TranslatedText";
import { Nullable } from "Common/MissingJavascriptFunctions";
import { ListOf } from "Common/ListOf";
import { PageWithNavigation } from "PageWithNavigation";
import { SettingsIcon } from "Users/SettingsIcon";

class ChangePasswordService {
	constructor() {
		this.Current = new EditableField("LabelCurrentPassword", "");
		this.New = new EditableField("LabelNewPassword", "");
		this.Confirm = new EditableField("LabelNewPasswordConfirm", "");

		this.ChangePasswordResult = new Receiver("UnknownError");
	}

	public ChangePassword(): void {
		this.ChangePasswordResult.Start(() => getUserApi(ServerService.Instance.CurrentApi).updateUserPassword({
			updateUserPassword: { CurrentPw: this.Current.Current.Value, NewPw: this.New.Current.Value },
			userId: ServerService.Instance.CurrentUserId.Value,
		}).catch((reason: AxiosError) => {
			throw Error((reason.response?.data as string) ?? "Missing Error Text");
		}).then(() => true));
	}

	public Current: EditableField<string>;
	public New: EditableField<string>;
	public Confirm: EditableField<string>;

	public ChangePasswordResult: Receiver<boolean>;

	static get Instance(): ChangePasswordService {
		return this._instance ?? (this._instance = new ChangePasswordService());
	}

	private static _instance: ChangePasswordService;
}

export const ChangePassword: React.FC = () => {
	return (
		<PageWithNavigation icon={<SettingsIcon />} content={() => (
			<SettingsNavigation direction="column">
				<PageTitle text={({ Key: "SavePassword" })} />
				<Loading
					receivers={[ChangePasswordService.Instance.ChangePasswordResult]}
					whenNotStarted={<ChangePasswordForm isSaving={false} />}
					whenLoading={<ChangePasswordForm isSaving={true} />}
					whenError={(errors) => <ChangePasswordForm isSaving={false} errors={errors} />}
					whenReceived={() => <FinishedPasswordChange />}
				/>
			</SettingsNavigation>
		)} />
	);
};

const ChangePasswordForm: React.FC<{ errors?: string[]; isSaving: boolean; }> = ({ errors, isSaving }) => {
	return (
		<Form direction="column" onSubmit={(() => ChangePasswordService.Instance.ChangePassword())} gap="2rem">
			<Layout direction="column" gap=".5rem" maxWidth="30rem">
				<FieldLabel field={ChangePasswordService.Instance.Current} />
				<TextField field={ChangePasswordService.Instance.Current} password px=".5em" py=".25em" bt br bb bl backgroundColor="Field" />
			</Layout>

			<Layout direction="column" gap="1rem" maxWidth="30rem">
				<Layout direction="column" gap=".5rem">
					<FieldLabel field={ChangePasswordService.Instance.New} />
					<TextField field={ChangePasswordService.Instance.New} password px=".5em" py=".25em" bt br bb bl backgroundColor="Field" />
				</Layout>

				<Layout direction="column" gap=".5rem">
					<FieldLabel field={ChangePasswordService.Instance.Confirm} />
					<TextField field={ChangePasswordService.Instance.Confirm} password px=".5em" py=".25em" bt br bb bl backgroundColor="Field" />
				</Layout>
			</Layout>

			{Nullable.Value(errors, <></>, (error) => (
				<ListOf
					direction="column" items={error}
					forEachItem={(e, i) => <Layout fontColor="Error" backgroundColor="AlternatePanel" px=".5rem" py=".5rem" direction="row" key={i}>{e}</Layout>}
				/>
			))}

			<Layout direction="row" gap="1rem" justifyContent="end">
				<Button
					type="submit" label="SavePassword"
					px=".5em" py=".5em" justifyContent="center"
					disabled={isSaving} icon={isSaving ? <LoadingIcon /> : undefined}
				/>
			</Layout>
		</Form>
	)
}

const FinishedPasswordChange: React.FC = () => {
	return (
		<TranslatedText textKey={{ Key: "PasswordSaved" }} />
	);
};
