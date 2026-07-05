export async function httpFetchAllMeals() {
    const response = await fetch('http://localhost:3000/meals');

    if (!response.ok) {
        return;
    }

    return await response.json();
}