
const ModelCard = ({model}) => {
    return (
        <div className="shadow-lg rounded-lg border  ">
            <div className="flex justify-center h-50 items-center bg-zinc-200 rounded-t-xl">
                <div className="w-40 h-40 flex justify-center items-center">
                    <img src={model.image} alt={model.title} className="w-full overflow-hidden"/>
                </div>
            </div>
            <div>
                <h1>
                    {model.title}
                </h1>
                <p>
                    {model.description}
                </p>
            </div>
        </div>
    );
};

export default ModelCard;