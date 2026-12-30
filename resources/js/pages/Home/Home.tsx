import {useState} from "react";
import {Link} from "react-router";
import {useAuth} from "../../contexts/AuthContext.tsx";
import {isAuthenticated} from "../../models/interfaces/User.ts";
import Notifications from "../../components/Notifications.tsx";

export default function Home() {
    return (
        <div className="vcb">
            <Nav/>
            <div className="home">
                <Content/>
            </div>
        </div>
    );
}

export function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);
    const {user} = useAuth();

    return (
        <nav>
            <div className="flex flex-row h-16">
                <div className="ml-auto flex items-center sm:hidden">
                    <button
                        onClick={toggleMenu}
                        type="button"
                        className="mr-4 relative inline-flex items-center justify-center p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset"
                        aria-controls="mobile-menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? (
                            <svg className="block size-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                                 stroke="currentColor" aria-hidden="true" data-slot="icon">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                            </svg>
                        ) : (
                            <svg className="block size-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                                 stroke="currentColor" aria-hidden="true" data-slot="icon">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
                            </svg>
                        )}
                    </button>
                </div>

                <div className="hidden hello sm:flex flex-row gap-4 mr-4 ml-auto">
                    <Link to="/">Home</Link>
                    <Link to="/radio">Radio</Link>
                    <Link to="/tv">TV</Link>
                    <Link to="/upload">Upload</Link>
                    {isAuthenticated(user) ? (
                        <Link to="/account">Account</Link>
                    ) : (
                        <Link to="/login">Login</Link>
                    )}
                    {isAuthenticated(user) && <Notifications/>}
                </div>
            </div>

            <div className="sm:hidden" id="mobile-menu">
                <div
                    className={`fixed top-16 right-0 bottom-0 w-1/2 bg-black/80 z-10 flex flex-col gap-2 transition-transform duration-300 ${
                        isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <Link to="/">Home</Link>
                    <Link to="/radio">Radio</Link>
                    <Link to="/tv">TV</Link>
                    <Link to="/upload">Upload</Link>
                    {isAuthenticated(user) ? (
                        <Link to="/account">Account</Link>
                    ) : (
                        <Link to="/login">Login</Link>
                    )}
                    {isAuthenticated(user) && <Notifications className="mx-auto"/>}
                </div>
            </div>
        </nav>
    );
}

export function Content() {
    return (
        <>
            <h1 className="text-center my-5 title text-4xl md:text-5xl lg:text-6xl">
                VotV Community Broadcaster
            </h1>

            <div className="panels">
                <div className="panel mx-auto xl:m-0">
                    <div className="subtitle">
                        Description
                    </div>
                    <div className="text flex flex-col gap-2 mt-2 mb-6">
                        <div>
                            VotV Community Broadcaster is a fan made website and is not affiliated with MrDrNose.
                        </div>
                        <div>
                            Its purpose is to provide an in-game radio station and tv station that broadcasts medias
                            shared by the community.
                        </div>
                        <br/>
                        <div>
                            Don't know how to add the streams to your online.txt? Check out the{" "}
                            <Link to="/help">Help</Link> page.
                        </div>
                    </div>

                    <div className="subtitle">
                        Features
                    </div>
                    <div className="text flex flex-col gap-2 mt-2 mb-2">
                        <div>Access a radio and tv station both available 24/7</div>
                        <div>Upload files that will be automatically parsed into these stations</div>
                        <div>Adjust file metadata</div>
                        <div>Download files uploaded by the community</div>
                    </div>
                </div>

                <div className="panel actions">
                    <div className="subtitle text-center">
                        Links
                    </div>
                    <div className="flex relative flex-col gap-4 mt-2 mb-6 items-center sm:items-baseline">
                        <Link to="/changelog">Changelog</Link>
                        <Link to="/credits">Credits</Link>
                        <Link to="/history">History</Link>
                        <Link to="/help">Help</Link>

                        <div className="flex flex-row w-full justify-between gap-10">
                            <a className="w-40" href="https://votvbroadcast.com/txt/radio.txt">
                                Radios Streams
                            </a>
                            <a className="w-40" href="https://votvbroadcast.com/txt/tv.txt">
                                TV Streams
                            </a>
                        </div>
                        <div className="flex flex-row w-full justify-between gap-10">
                        <Link className="w-40" to="/suggestions">Suggestions</Link>
                        <Link className="w-40" to="/bugs">Bugs</Link>
                        </div>

                        <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl subtitle">External</div>
                        <div className="flex flex-row w-full justify-between gap-10">
                            <a className="w-40" href="https://votv.dev">votv.dev</a>
                            <a className="w-40" href="https://assets.votvbroadcast.com/">Assets Hub</a>
                        </div>

                        <a href="https://github.com/Foxaryse/ArchiveCommunityBranch/tree/main/linux/scripts/onlinevideoworkaround">
                            onlinevideoworkaround
                            <br/> (TV streams on Linux!)
                        </a>
                    </div>
                </div>
                <div className="panel invisible">Gallery here</div>
            </div>
        </>
    );
}
