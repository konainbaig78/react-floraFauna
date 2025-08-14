import React from "react";
import CountUp from "react-countup";

const Stats = () => {
  const data = [
    { value: 5000, suffix: " Mwh", label: "Renewable Energy Generated" },
    { value: 2500, suffix: "+", label: "Renewable Energy Generated" },
    { value: 10000, suffix: "+", label: "Renewable Energy Generated" },
    { value: 15, suffix: "%", label: "Renewable Energy Generated" },
  ];

  return (
    <div id='stats' className="flex  md:grid-cols-2 sm:grid-cols-2 md:grid sm:grid justify-center gap-20 py-15 my-5 bg-white text-black">
      {data.map((stat, index) => (
        <div key={index} className="text-center">
          <h2 className="text-6xl font-normal ">
            <CountUp end={stat.value} duration={5} suffix={stat.suffix} />
          </h2>
          <p className="text-sm text-gray-600">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
