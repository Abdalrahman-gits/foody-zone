function Meal({
  meal,
}: {
  meal: {
    name: string;
    price: number;
    text: string;
    image: string;
    id: string;
  };
}) {
  return (
    <li className="xsm:flex-row xsm:items-stretch xsm:text-start xsm:gap-2 flex flex-col items-center rounded-[20px] border border-stone-100 p-2.5 text-center backdrop-blur-sm">
      <img className="w-32" src={meal.image} alt={meal.name} />
      <div className="flex flex-col">
        <h2 className="mb-3 font-semibold">{meal.name}</h2>
        <p className="text-xs leading-4">{meal.text}</p>
        <span className="xsm:mt-auto xsm:ml-auto xsm:mr-0 mt-5 mr-auto ml-auto rounded-md bg-red-500 px-3 py-1 text-sm">
          ${meal.price.toFixed(2)}
        </span>
      </div>
    </li>
  );
}

export default Meal;
