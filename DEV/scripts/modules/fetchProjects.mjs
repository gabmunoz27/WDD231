// fetchProjects.mjs — single source of project data for every page

const DATA_URL = "data/projects.json";

export async function fetchProjects() {
  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const projects = await response.json();
    return projects;
  } catch (error) {
    console.error("Could not load the project data:", error);
    throw error;
  }
}
