import * as React from "react";
import { Layout, StyleLayoutPropsWithRequiredDirection } from "Common/Layout";
import { HyperLink } from "Common/HyperLink";
import { useLocation  } from "react-router-dom";
import { TranslatedText, TranslationRequest } from "Common/TranslatedText";

export const SettingsNavigation: React.FC<{ children: React.ReactNode }&StyleLayoutPropsWithRequiredDirection> = ({ children, ...props }) => {
	const location = useLocation();

	return (
		<Layout direction="row" gap="2rem" grow>
			<Layout direction="column" alignItems="end" br px=".5rem" gap=".5rem" py=".5rem" width="12rem">
				<HyperlinkOrCurrentlyViewing to="/ManageDisplay" label={{ Key: "Display" }} currentLocation={location.pathname} />
				<HyperlinkOrCurrentlyViewing to="/ChangePassword" label={{ Key: "HeaderPassword" }} currentLocation={location.pathname} />
			</Layout>

			<Layout overflowY="auto" grow gap="2rem" py="1rem" {...props}>
				{React.Children.map(children, (c) => c)}
			</Layout>
		</Layout>
	)
};

const HyperlinkOrCurrentlyViewing: React.FC<{ to: string; currentLocation: string; label: string|TranslationRequest }> = ({ to, currentLocation, label }) => {
	return to === currentLocation
		? <TranslatedText elementType="span" textKey={label} layout={{ fontSizeREM: 1.1, fontWeight: "bold", bb: true }} />
		: <HyperLink to={to} direction="row" label={label} fontSizeREM={1.1} />;
};
