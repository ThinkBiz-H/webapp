import { useParams } from "react-router-dom";

export default function Service() {
  const { catId } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Category ID : {catId}</h1>
    </div>
  );
}
