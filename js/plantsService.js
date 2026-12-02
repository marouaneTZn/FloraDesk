const PLANTS_API_URL = './plants.json';
const TIMEOUT_DURATION = 8000;

export async function request() {
  try {
    const response = await fetch(PLANTS_API_URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Request failed:", error);
  }
}

