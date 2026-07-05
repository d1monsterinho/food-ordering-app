import {useEffect, useState} from "react";
import {httpFetchAllMeals} from "../../utils/http.js";
import MealItem from "./MealItem.jsx";

export default function Meals() {
    const [meals, setMeals] = useState([]);
    const [areMealsLoading, setAreMealsLoading] = useState(false);

    useEffect(() => {
        async function fetchAllMeals() {
            const allMeals = await httpFetchAllMeals();
            setMeals(allMeals);
            setAreMealsLoading(false);
        }

        setAreMealsLoading(true);
        fetchAllMeals();

    }, []);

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