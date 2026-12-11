/* PseudoToolkit Full-Site Reading Progress Tracker */
(function() {
	const REQUIRED_PAGES = [
		{ slug: "index", file: "index.html", title: "Home" },
		{ slug: "how-courts-rule", file: "how-courts-rule.html", title: "Understanding Family Courts" },
		{ slug: "who-is-your-judge", file: "who-is-your-judge.html", title: "Who Really Is Your Judge?" },
		{ slug: "alienation", file: "alienation.html", title: "The Disproved Science" },
		{ slug: "language", file: "language.html", title: "Decoding Courtroom Rhetoric" },
		{ slug: "cases", file: "cases.html", title: "Case Archives & Reforms" },
		{ slug: "about-us", file: "about-us.html", title: "About Us" },
		{ slug: "sources", file: "sources.html", title: "Sources & Legal Authorities" },
		{ slug: "specialnote", file: "specialnote.html", title: "Special Note" }
	];
	const STORAGE_KEY = "pt_visited_slugs";

	function getCurrentSlug() {
		let path = window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index";
		path = path.replace(/\.html$/i, "").toLowerCase();
		return path === "" ? "index" : path;
	}

	function getVisitedSet() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			const arr = raw ? JSON.parse(raw) : [];
			return new Set(Array.isArray(arr) ? arr : []);
		} catch (e) {
			return new Set();
		}
	}

	function saveVisitedSet(set) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
		} catch (e) {}
	}

	const currentSlug = getCurrentSlug();
	const visited = getVisitedSet();
	if (REQUIRED_PAGES.some(p => p.slug === currentSlug)) {
		visited.add(currentSlug);
		saveVisitedSet(visited);
	}

	window.PseudoProgress = {
		requiredPages: REQUIRED_PAGES,
		getVisitedCount: function() {
			return REQUIRED_PAGES.filter(p => visited.has(p.slug)).length;
		},
		getMissingPages: function() {
			return REQUIRED_PAGES.filter(p => !visited.has(p.slug));
		},
		isComplete: function() {
			return REQUIRED_PAGES.every(p => visited.has(p.slug));
		}
	};
})();
