import * as React from "react";
import * as ReactDOM from "react-dom";
import { useLocation } from "react-router-dom";
import { createUseStyles } from "react-jss";
import { ObservableArray } from "@residualeffect/reactor";
import { Nullable } from "Common/MissingJavascriptFunctions";
import { DimensionZLayers } from "Common/Layout";
import { ThemeBackgroundColors, ThemeService } from "Themes/ThemeService";

const body = document.getElementsByTagName("body")[0];
const modalRoot = document.createElement('div');
body.appendChild(modalRoot);

let lastZIndex: number = DimensionZLayers.Modal;
const outsideModalClickHandlerEvents: ObservableArray<(evt: MouseEvent) => void> = new ObservableArray([]);
const escapeModalKeyHandlerEvents: ObservableArray<(evt: KeyboardEvent) => void> = new ObservableArray([]);
const closedFuncs: ObservableArray<() => void> = new ObservableArray([]);

interface ModalProps {
	open: boolean;
	classes?: string[];
	backgroundColor?: ThemeBackgroundColors;
	onClosed: () => void;
	children: React.ReactNode;
	minWidth?: string;
	maxWidth?: string;
}

export const ResetModalOnLocationChange: React.FC = () => {
	const [modalClasses] = [useStyles()];

	React.useEffect(() => { 
		ResetAllModals();
		modalRoot.classList.add(modalClasses.modalOverlay);
	}, [useLocation()]);
	return <></>;
};

function ResetAllModals(): void {
	body.classList.remove("is-open");
	modalRoot.innerHTML = "";

	closedFuncs.Value.forEach((func) => {
		func();
	});

	closedFuncs.clear();
	
	outsideModalClickHandlerEvents.Value.forEach((handler) => {
		modalRoot.removeEventListener("click", handler);
		outsideModalClickHandlerEvents.remove(handler);
	});

	escapeModalKeyHandlerEvents.Value.forEach((handler) => {
		body.removeEventListener("keyup", handler);
		escapeModalKeyHandlerEvents.remove(handler);
	});
}

export const CenteredModal: React.FC<ModalProps> = (props) => {
	const modalClasses = useStyles();
	const [element] = React.useState(document.createElement("div"));

	const tryCleanupModal = () => {
		if (modalRoot.contains(element)) {
			modalRoot.removeChild(element);
		}

		if (!modalRoot.hasChildNodes()) {
			body.classList.remove("is-open");
		}

		modalRoot.classList.remove(modalClasses.fadeBackground);
	};

	function outsideModalClickHandler(evt: MouseEvent) { { if (evt.target == modalRoot) { props.onClosed(); } } }
	function escapeModalKeyHandler(evt: KeyboardEvent) { { if (evt.key == "Escape") { props.onClosed(); } } }

	const portal = ReactDOM.createPortal(props.children, element);

	React.useEffect(() => {
		if (props.open) {
			modalRoot.appendChild(element);
			modalRoot.addEventListener("click", outsideModalClickHandler);
			body.addEventListener("keyup", escapeModalKeyHandler);
			outsideModalClickHandlerEvents.push(outsideModalClickHandler);
			escapeModalKeyHandlerEvents.push(escapeModalKeyHandler);
			closedFuncs.push(props.onClosed);
			body.classList.add("is-open");
			modalRoot.classList.add(modalClasses.fadeBackground);
		} else {
			if (modalRoot.contains(element))
			{
				modalRoot.removeChild(element);
			}

			if (modalRoot.children.length === 0) {
				lastZIndex = DimensionZLayers.Modal;
			}

			modalRoot.removeEventListener("click", outsideModalClickHandler);
			body.removeEventListener("keyup", escapeModalKeyHandler);
			outsideModalClickHandlerEvents.remove(outsideModalClickHandler);
			escapeModalKeyHandlerEvents.remove(escapeModalKeyHandler);
			closedFuncs.remove(props.onClosed);
			modalRoot.classList.remove(modalClasses.fadeBackground);
		}

		element.className = `${modalClasses.centeredModal} ${props.classes?.join(" ") ?? ""}`;
		Nullable.TryExecute(ThemeService.Instance.ConvertBackgroundColor(props.backgroundColor), (color) => element.style.backgroundColor = color);
		Nullable.TryExecute(ThemeService.Instance.ConvertBorderColor(props.backgroundColor), (color) => element.style.borderColor = color);
		element.style.minWidth = props.minWidth ?? "";
		element.style.maxWidth = props.maxWidth ?? "";

		return tryCleanupModal;
	}, [ props.open ]);
	return portal;
}

export interface AnchoredModalProps extends ModalProps {
	anchorElement: HTMLElement|null;
	opensInDirection: "left"|"right";
	anchorAlignment?: "left"|"center"|"right";
}

export const AnchoredModal: React.FC<AnchoredModalProps> = (props) => {
	const modalClasses = useStyles();
	const [element] = React.useState(document.createElement("div"));

	const tryCleanupModal = () => {
		if (modalRoot.contains(element)) {
			modalRoot.removeChild(element);
		}

		if (!modalRoot.hasChildNodes()) {
			body.classList.remove("is-open");
		}
	};

	function outsideModalClickHandler(evt: MouseEvent) { { if (evt.target == modalRoot) { props.onClosed(); } } }
	function escapeModalKeyHandler(evt: KeyboardEvent) { { if (evt.key == "Escape") { props.onClosed(); } } }

	const portal = ReactDOM.createPortal(props.children, element);

	React.useEffect(() => {
		if (props.open) {
			modalRoot.appendChild(element);
			modalRoot.addEventListener("click", outsideModalClickHandler);
			body.addEventListener("keyup", escapeModalKeyHandler);
			outsideModalClickHandlerEvents.push(outsideModalClickHandler);
			escapeModalKeyHandlerEvents.push(escapeModalKeyHandler);
			closedFuncs.push(props.onClosed);
			body.classList.add("is-open");
		} else {
			tryCleanupModal();

			if (modalRoot.children.length === 0) {
				lastZIndex = DimensionZLayers.Modal;
			}

			modalRoot.removeEventListener("click", outsideModalClickHandler);
			body.removeEventListener("keyup", escapeModalKeyHandler);
			outsideModalClickHandlerEvents.remove(outsideModalClickHandler);
			escapeModalKeyHandlerEvents.remove(escapeModalKeyHandler);
			closedFuncs.remove(props.onClosed);
		}

		element.className = `${modalClasses.anchoredModal} ${props.classes?.join(" ") ?? ""}`;
		element.style.zIndex = (++lastZIndex).toString();
		Nullable.TryExecute(ThemeService.Instance.ConvertBackgroundColor(props.backgroundColor), (color) => element.style.backgroundColor = color);
		Nullable.TryExecute(ThemeService.Instance.ConvertBorderColor(props.backgroundColor), (color) => element.style.borderColor = color);

		if (props.anchorElement !== null) {
			const anchorRect = props.anchorElement.getBoundingClientRect();
			const anchorAlignment = props.anchorAlignment ?? "left";
			element.style.top = `${anchorRect.bottom + 2}px`;

			if (props.opensInDirection === "right") {
				if (anchorAlignment === "left") {
					element.style.left = `${anchorRect.left}px`;
				} else if (anchorAlignment === "center") {
					element.style.left = `${anchorRect.left + anchorRect.width / 2}px`;
				} else {
					element.style.left = `${anchorRect.left + anchorRect.width}px`;
				}
			} else {
				if (anchorAlignment === "left") {
					element.style.right = `${body.clientWidth - anchorRect.left}px`;
				} else if (anchorAlignment === "center") {
					element.style.right = `${body.clientWidth - anchorRect.left - anchorRect.width / 2}px`;
				} else {
					element.style.right = `${body.clientWidth - anchorRect.left - anchorRect.width}px`;
				}
			}
		}

		return tryCleanupModal;
	}, [ props.open ]);
	return portal;
};

function detectScrollbarWidth(): number {
	const scrollDiv = document.createElement("div");

	scrollDiv.style.overflowY = "scroll";
	scrollDiv.style.width = "3em";
	scrollDiv.style.height = "3em";

	document.body.appendChild(scrollDiv);
	const scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
	document.body.removeChild(scrollDiv);

	return scrollbarWidth;
}

const useStyles = createUseStyles({
	"@global": {
		"body": {
			overflowY: "scroll",
		},
		".is-open": {
			overflow: "hidden",
			paddingRight: detectScrollbarWidth(),
		},
	},
	modalOverlay: {
		position: "fixed",
		top: 0,
		bottom: 0,
		left: 0,
		right: 0,
		zIndex: DimensionZLayers.Modal,
		display: "none",

		".is-open &": {
			display: "block",
		},
	},
	fadeBackground: {
		background: "rgba(0,0,0,.80)",
	},
	anchoredModal: {
		position: "absolute",
		display: "none",
		border: "1px solid transparent",

		".is-open &": {
			display: "block",
		},
	},
	centeredModal: {
		position: "absolute",
		display: "none",
		top: "50%",
		left: "50%",
		transform: "translate(-50%, -50%)",

		".is-open &": {
			display: "block",
		},
	},
});
