import { Outlet, useNavigation } from "react-router-dom";
import Header from "./Header";
import Loader from "./Loader";

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="flex min-h-dvh flex-col text-stone-100">
      <Header />

      <main className="relative mt-[-5px] w-full grow bg-[url('assets/bg.png')] bg-cover px-4">
        {isLoading && <Loader />}
        {!isLoading && (
          <ul className="xsm:grid-cols-[repeat(auto-fit,340px)] mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,282px)] justify-center gap-6 px-4 py-10">
            <Outlet />
          </ul>
        )}
      </main>
    </div>
  );
}

export default AppLayout;
