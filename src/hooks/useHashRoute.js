import { useEffect, useState } from "react";
import { routeIds } from "../routes";

export const HUB = "hub";

/** "#/about" -> "about"; legacy "#about" -> "about"; anything unknown -> hub. */
export const parseHash = (hash = window.location.hash) => {
    const id = hash.replace(/^#\/?/, "").split(/[/?]/)[0];
    return routeIds.includes(id) ? id : HUB;
};

export const hrefFor = (id) => (id === HUB ? "#/" : `#/${id}`);

export const navigate = (id) => {
    window.location.hash = hrefFor(id);
};

const useHashRoute = () => {
    const [route, setRoute] = useState(() => parseHash());

    useEffect(() => {
        // Normalise legacy anchors (#about) so the back button stays consistent.
        const { hash } = window.location;
        if (hash && !hash.startsWith("#/")) {
            window.history.replaceState(null, "", hrefFor(parseHash(hash)));
        }

        const onHashChange = () => setRoute(parseHash());
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    return route;
};

export default useHashRoute;
