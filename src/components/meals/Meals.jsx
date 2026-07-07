import {useEffect, useState} from "react";
import {httpFetchAllMeals} from "../../utils/http.js";
import MealItem from "./MealItem.jsx";
import useHttp from "../../hooks/useHttp.jsx";

export default function Meals() {
    const {
        sendRequest,
        responseData: meals,
        isLoading: areMealsLoading,
    } = useHttp(httpFetchAllMeals, []);

    useEffect(() => {
        sendRequest(null); // we can omit argument since target get request doesn't require any config
    }, [httpFetchAllMeals]);

    return (
        <>
            {areMealsLoading && (
                <p>Meals are loading...</p>
            )}

            {!areMealsLoading && (
                <ul id="meals">
                    {meals.map(meal => (
                        <MealItem key={meal.id} {...meal}/>
                    ))}
                </ul>
            )}
        </>
    );
}