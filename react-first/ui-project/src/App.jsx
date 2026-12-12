import React from "react";
import Section2 from "./components/Section2/Section2";
import Section1 from "./components/Section1/Section1";
const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "",
      tag: "Satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "",
      tag: "UnderServed",
    },
    {
      img: "https://images.unsplash.com/photo-1555421689-43cad7100750?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "",
      tag: "UnderBanked",
    },
    {
      img: "https://images.unsplash.com/photo-1546979859-b7d45d499dd6?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "",
      tag: "UnderDog",
    },
  ];
  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  );
};

export default App;
