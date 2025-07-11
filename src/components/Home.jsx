import React from "react";
import Body from "./Body";
import Services from "./Services";
import Featured_worker from "./Featured_worker";
import How_it_work from "./How_it_work";
import Get_Started from "./Get_Started";
import Join_worker from "./Join_worker";


const Home = () => {
  return (
    <div>
      <Body />
      <Services />
      <Featured_worker />
      <How_it_work />
      <Get_Started />
      <Join_worker/>
    </div>
  );
};

export default Home;
