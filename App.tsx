import * as React from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, Outlet, createBrowserRouter } from "react-router-dom";
import { useGlobalStyles, useCalculatedBreakpoint } from "AppStyles";
import { ResetModalOnLocationChange } from "Common/Modal";
import { useObservable } from "@residualeffect/rereactor";
import { ThemeService } from "Themes/ThemeService";
import { ErrorBoundary } from "react-error-boundary";
import { LoadArrayPrototype } from "Common/ArrayPrototype";
import { LoadNumberPrototype } from "Common/NumberPrototype";

import { NotFound } from "Common/NotFound";
import { LoadingErrorMessages } from "Common/LoadingErrorMessages";
import { ItemListView, ItemListViewWithDataSource } from "ItemList/ItemListView";

import { ServerDashboard } from "ServerAdmin/ServerDashboard";
import { ManageLibrary } from "Servers/ManageLibrary";
import { ManageUser } from "ServerAdmin/ManageUser";
import { CreateUser } from "ServerAdmin/CreateUser";
import { Icons } from "ServerAdmin/Icons";

import { Home } from "Home/Home";
import { Person } from "People/Person";

import { PlaylistView } from "Playlists/PlaylistView";

import { ManageDisplay } from "Users/ManageDisplay";
import { ChangePassword } from "Users/ChangePassword";
import { RequireServerAndUser } from "Users/RequireServerAndUser";

import { AudioBook } from "Books/AudioBook";
import { Book } from "Books/Book";
import { Show } from "Shows/Show";
import { Movie } from "Movies/Movie";
import { Photo } from "Photos/Photo";
import { Video } from "Videos/Video";
import { MusicAlbum } from "Music/MusicAlbum";
import { PhotoAlbum } from "Photos/PhotoAlbum";
import { MusicArtist } from "Music/MusicArtist";
import { Collection } from "Collections/Collection";

import { Studio } from "Studios/Studio";

import { Tag } from "Tags/Tag";
import { Tags } from "Tags/Tags";

import { ResumeView } from "ItemList/ResumeView";
import { FavoritesView } from "Users/FavoritesView";

import { Genre } from "Genres/Genre";
import { Genres } from "Genres/Genres";

import { SongListView } from "Music/SongListView";
import { MusicVideo } from "Music/MusicVideo";
import { RequiresTranslationsLoaded } from "Common/TranslatedText";
import { MediaPlayer } from "MediaPlayer/MediaPlayer";
import { PageWithNavigation } from "PageWithNavigation";
import { QuestionMarkIcon } from "CommonIcons/QuestionMarkIcon";
import { MusicArtistIcon } from "Music/MusicArtistIcon";
import { MusicArtistService } from "Music/MusicArtistService";

const AppWrapper: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
	const [breakpoint, ResponsiveProvider] = useCalculatedBreakpoint();

	return (
		<ResponsiveProvider value={breakpoint}>
			<RequiresTranslationsLoaded>
				<RequireServerAndUser>
					<ErrorBoundary fallback={<LoadingErrorMessages errorTextKeys={["UnknownError"]} retryAction={() => window.location.reload()} />}>
						<Outlet />{React.Children.map(children, c => c)}
						<MediaPlayer />
					</ErrorBoundary>
				</RequireServerAndUser>
			</RequiresTranslationsLoaded>

			<ResetModalOnLocationChange />
		</ResponsiveProvider>
	);
};

const App: React.FC<{ basePath: string }> = (props) => {
	const theme = useObservable(ThemeService.Instance.CurrentTheme);
	React.useEffect(() => { ThemeService.Instance.ApplyThemeToCssVariables(theme); }, [theme]);

	useGlobalStyles();

	return (
		<RouterProvider
			router={createBrowserRouter([
				{
					path: "/",
					element: <AppWrapper />,
					errorElement: <LoadingErrorMessages errorTextKeys={["UnknownError"]}/>,
					children: [
						{ path: "/CreateUser", element: <CreateUser />},
						{ path: "/ManageUser/:userId", element: <ManageUser />},

						{ path: "/Library/:libraryId", element: <ManageLibrary /> },
						{ path: "/ChangePassword", element: <ChangePassword /> },
						{ path: "/ManageDisplay", element: <ManageDisplay /> },

						{ path: "/Person/:personId", element: <Person /> },

						{ path: "/Resume/:viewOptionsKey", element: <ResumeView /> },
						{ path: "/Resume", element: <ResumeView /> },

						{ path: "/Favorites/:viewOptionsKey", element: <FavoritesView /> },
						{ path: "/Favorites", element: <FavoritesView /> },

						{ path: "/Playlists/:libraryId", element: <ItemListView itemKind="Playlist" paramName="libraryId" /> },
						{ path: "/Playlist/:playlistId", element: <PlaylistView /> },

						{ path: "/Book/:bookId", element: <Book /> },
						{ path: "/AudioBook/:audioBookId", element: <AudioBook /> },
						{ path: "/Books/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="Book" paramName="libraryId" /> },
						{ path: "/Books/:libraryId", element: <ItemListView itemKind="Book" paramName="libraryId" /> },

						{ path: "/Shows/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="Series" paramName="libraryId" /> },
						{ path: "/Shows/:libraryId", element: <ItemListView itemKind="Series" paramName="libraryId" /> },
						{ path: "/Show/:showId", element: <Show /> },
						{ path: "/Show/:showId/Season/:seasonId", element: <Show /> },
						{ path: "/Show/:showId/Episode/:episodeId", element: <Show /> },

						{ path: "/Music/Album/:albumId", element: <MusicAlbum /> },
						{ path: "/Music/Artist/:artistId", element: <MusicArtist /> },

						{ path: "/MusicVideos/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="MusicVideo" paramName="libraryId" /> },
						{ path: "/MusicVideos/:libraryId", element: <ItemListView itemKind="MusicVideo" paramName="libraryId" /> },
						{ path: "/MusicVideo/:musicVideoId", element: <MusicVideo /> },

						{ path: "/Music/Songs/:libraryId/:viewOptionsKey", element: <SongListView /> },
						{ path: "/Music/Songs/:libraryId", element: <SongListView /> },
						{ path: "/Music/Albums/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="MusicAlbum" paramName="libraryId" /> },
						{ path: "/Music/Albums/:libraryId", element: <ItemListView itemKind="MusicAlbum" paramName="libraryId" /> },
						{ path: "/Music/Artists/:libraryId/:viewOptionsKey", element: <ItemListViewWithDataSource dataSource="MusicArtists" paramName="libraryId" icon={<MusicArtistIcon />} filterTypes={MusicArtistService.filterOptions} sortTypes={MusicArtistService.sortOptions} /> },
						{ path: "/Music/Artists/:libraryId", element: <ItemListViewWithDataSource dataSource="MusicArtists" paramName="libraryId" icon={<MusicArtistIcon />} filterTypes={MusicArtistService.filterOptions} sortTypes={MusicArtistService.sortOptions} /> },

						{ path: "/HomeVideos/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="PhotoAlbum" paramName="libraryId" /> },
						{ path: "/HomeVideos/:libraryId", element: <ItemListView itemKind="PhotoAlbum" paramName="libraryId" /> },

						{ path: "/Video/:videoId", element: <Video /> },
						{ path: "/Photo/:photoId", element: <Photo /> },
						{ path: "/PhotoAlbum/:albumId", element: <PhotoAlbum /> },

						{ path: "/Movies/:libraryId/:viewOptionsKey", element: <ItemListView itemKind="Movie" paramName="libraryId" /> },
						{ path: "/Movies/:libraryId", element: <ItemListView itemKind="Movie" paramName="libraryId" /> },
						{ path: "/Movie/:movieId", element: <Movie /> },

						{ path: "/Studio/:studioId/:viewOptionsKey", element: <Studio /> },
						{ path: "/Studio/:studioId", element: <Studio /> },

						{ path: "/Collections/:collectionsId/:viewOptionsKey", element: <ItemListView itemKind="BoxSet" paramName="collectionsId" /> },
						{ path: "/Collections/:collectionsId", element: <ItemListView itemKind="BoxSet" paramName="collectionsId" /> },
						{ path: "/Collection/:collectionId/:viewOptionsKey", element: <Collection /> },
						{ path: "/Collection/:collectionId", element: <Collection /> },

						{ path: "/Tags/:tag/:viewOptionsKey", element: <Tag /> },
						{ path: "/Tags/:tag", element: <Tag /> },
						{ path: "/Tags", element: <Tags /> },

						{ path: "/Genres/:genre/:viewOptionsKey", element: <Genre /> },
						{ path: "/Genres/:genre", element: <Genre /> },
						{ path: "/Genres", element: <Genres /> },

						{ path: "/Dashboard", element: <ServerDashboard /> },
						{ path: "/Icons", element: <Icons /> },

						{ index: true, element: <Home /> },
					]
				},
				{ path: "*", element: <AppWrapper><PageWithNavigation icon={<QuestionMarkIcon />} content={() => <NotFound />} /></AppWrapper> },
			], { basename: props.basePath })}
		/>
	)
}

if (!LoadArrayPrototype || !LoadNumberPrototype) {
	throw Error("Did not load prototypes");
}

 /* Pass in the DOM element to render inside of into the initialize function and watch react do it's thing. */
declare global { interface Window { initialize?: (element: Element, basePath: string) => void; } }
window.initialize = window.initialize ?? ((element, basePath) => { createRoot(element).render(<App basePath={basePath} />); document.body.className = "jellyfin-base"; });
