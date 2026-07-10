import GaugeComponent from "react-gauge-component";

function BudgetHealth({
  spent,
  remaining,
  percentage,
}) {
  return (
    <div className="bg-lime-50 w-full p-4">

      <div className="bg-white w-full max-w-6xl mx-auto rounded-3xl shadow-md p-4 md:p-8">

        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
          Budget Health
        </h2>

        <div className="flex justify-center">
          <div className="w-full max-w-[400px]">

            <GaugeComponent
              type="semicircle"
              value={percentage}
              minValue={0}
              maxValue={100}
              pointer={{ hide: true }}
              arc={{
                colorArray: ["#1B6B4A", "#E4E6D9"],
              }}
            />

          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-16 mt-6">

          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold">
              ${spent.toFixed(2)}
            </h2>

            <p className="text-gray-500">
              Spent
            </p>
          </div>

          <div className="hidden md:block w-px h-14 bg-gray-300"></div>

          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-green-700">
              ${remaining.toFixed(2)}
            </h2>

            <p className="text-gray-500">
              Remaining
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default BudgetHealth;