export async function httpFetchAllMeals() {
    const response = await fetch('http://localhost:3000/meals');
    const responseData = await response.json();

    if (!response.ok) {
        throw new Error(responseData.message || 'Error fetching all meals data.')
    }

    return await responseData;
}

export async function httpSubmitOrder({order, items}) {
    const orderBody = {
        order: {
            customer: {
                ...order,
            },
            items,
        }
    }

    const response = await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderBody),
    });

    const responseData = await response.json();

    if (!response.ok) {
        throw new Error(responseData.message || 'Error occurred during submitting order.')
    }

    return responseData;
}