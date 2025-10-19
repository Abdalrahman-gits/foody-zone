import Swal from "sweetalert2";
import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import { getAllFood } from "../services/foodApi";
import Meal from "./Meal";
import { useEffect } from "react";

type menuType = {
  name: string;
  price: number;
  text: string;
  image: string;
  id: string;
  type: string;
};

function SearchResults() {
  const navigate = useNavigate();
  const foodList = useLoaderData() as menuType[];
  const { mealName } = useParams<{ mealName: string }>();

  const breakfastList: menuType[] = foodList.filter(
    (meal: menuType) =>
      meal.name.toLowerCase().includes(mealName?.toLowerCase() || "") ||
      meal.type.toLowerCase().includes(mealName?.toLowerCase() || ""),
  );

  useEffect(
    function () {
      if (breakfastList.length === 0) {
        Swal.fire({
          icon: "error",
          title: "Oops",
          text: "No Matched Results !!",
          width: "300px",
        }).then((res) => {
          if (res.isConfirmed) navigate("/");
        });
      }
    },
    [breakfastList.length, navigate],
  );

  if (breakfastList.length === 0)
    return <p className="text-center">No matched results</p>;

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

export default SearchResults;
