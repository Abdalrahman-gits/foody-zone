import { useLoaderData } from "react-router-dom";
import { getAllFood } from "../services/foodApi";
import Meal from "./Meal";

type menuType = {
  name: string;
  price: number;
  text: string;
  image: string;
  id: string;
  type: string;
};

function Breakfast() {
  const foodList = useLoaderData();

  const breakfastList: menuType[] = foodList.filter(
    (meal: menuType) => meal.type === "breakfast",
  );

  return (
    <>
      {breakfastList.map((meal: menuType) => (
        <Meal key={meal.id} meal={meal} />
      ))}
    </>
  );
}

export async function loader() {
  const foodList = await getAllFood();
  return foodList;
}

export default Breakfast;
