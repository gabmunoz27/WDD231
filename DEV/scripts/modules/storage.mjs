// storage.mjs — thin wrapper over localStorage so a blocked store never breaks a page

const FILTER_KEY = "devfolio-area-filter";
const VIEWED_KEY = "devfolio-viewed-projects";
const CONTACT_KEY = "devfolio-contact-details";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.error(`Could not read ${key} from local storage:`, error);
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save ${key} to local storage:`, error);
  }
}

export function getSavedFilter() {
  return read(FILTER_KEY, "all");
}

export function saveFilter(area) {
  write(FILTER_KEY, area);
}

export function getViewedProjects() {
  return read(VIEWED_KEY, []);
}

export function markProjectViewed(id) {
  const viewed = getViewedProjects();

  if (!viewed.includes(id)) {
    viewed.push(id);
    write(VIEWED_KEY, viewed);
  }

  return viewed;
}

export function getContactDetails() {
  return read(CONTACT_KEY, null);
}

export function saveContactDetails(details) {
  write(CONTACT_KEY, details);
}
