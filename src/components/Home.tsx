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

function Home() {
  const foodList = useLoaderData();

  return (
    <>
      {foodList.map((meal: menuType) => (
        <Meal key={meal.id} meal={meal} />
      ))}
    </>
  );
}

export async function loader() {
  const foodList = await getAllFood();
  return foodList;
}

export default Home;
