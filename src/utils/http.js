export async function httpFetchAllMeals() {
    const response = await fetch('http://localhost:3000/meals');

    if (!response.ok) {
        return;
    }

    return await response.json();
}

export async function httpSubmitOrder(order, items) {
    const orderBody = {
        order: {
            customer: {
                ...order,
            },
            items,
        }
    }

    await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderBody),
    });
}