import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="size-full flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-[430px] h-full max-h-[932px] bg-background rounded-2xl overflow-hidden shadow-2xl relative">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
