import { use } from "react";
import ModelCard from "./ModelCard/ModelCard";

const Models = ({ modelsPromise }) => {
  const data = use(modelsPromise);
  return (
    <div className="mt-10 w-11/12 mx-auto my-10">
      <div className="text-center mb-10">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold">Choose Your AI Model</h1>
          <p className="text-lg text-gray-500">
            One subscription gives you access to all frontier AI models
          </p>
        </div>
      </div>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map(model=> <ModelCard key={model.id} model={model} />)}
      </div>
    </div>
  );
};

export default Models;
