
import React from "react";
import { ItemContent } from "./itemContent";

export const ContentCard = () => {
  const items = [
    {
      title: "Hundreds of Residents Protest in the City",
      image:
        "https://www.zmantelaviv.com/wp-content/uploads/2022/02/shutterstock_1121113337.jpg",
      text: "City streets were filled with demonstrators demanding immediate change on key local issues..."
    },
    {
      title: "Better Sleep Starting Tonight",
      image:
        "https://storage.hidabroot.org/articles_new/316125_tumb_730X500.jpg",
      text: "A new study reveals that short pre-sleep exercises – light stretches and deep breathing – can significantly improve sleep quality..."
    },
    {
      title: "Smart Robot Enters the Home",
      image:
        "https://tech-buzz.co.il/wp-content/uploads/2025/05/ai-powered-device-concept-1024x700.jpg",
      text: "The tech world brings a home revolution: a new robot capable of performing daily tasks such as cleaning, organizing, and tidying up..."
    }
  ];

  return (
    <div className="cards-wrapper">
      {items.map((item, index) => (
        <ItemContent
          key={index}
          title={item.title}
          image={item.image}
          text={item.text}
        />
      ))}
    </div>
  );
};
