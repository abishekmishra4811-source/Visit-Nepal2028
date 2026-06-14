import React from "react";


import rara from "../assets/rara.jpg";
import phoksundo from "../assets/phoksundo.jpg";
import khaptad from "../assets/khaptad.jpg";
import tsum from "../assets/tsum.jpg";
import narphu from "../assets/narphu.jpg";
import mohare from "../assets/mohare.jpg";
import limi from "../assets/limi.jpg";
import badimalika from "../assets/badimalika.jpg";
import panchpokhari from "../assets/panchpokhari.jpg";
import sailung from "../assets/sailung.jpg";

const places = [
  {
    name: "Rara Lake",
    image: rara,
    desc: "नेपालको सबैभन्दा ठूलो ताल। निलो पानी र शान्त वातावरण। कम भीड भएको प्राकृतिक स्वर्ग।",
  },
  {
    name: "Phoksundo Lake",
    image: phoksundo,
    desc: "गाढा नीलो रंगको प्रसिद्ध ताल। दुर्गम तर अत्यन्त सुन्दर ट्रेकिङ गन्तव्य।",
  },
  {
    name: "Khaptad National Park",
    image: khaptad,
    desc: "विशाल घाँसे मैदान, धार्मिक महत्व र शान्त वातावरणले भरिएको राष्ट्रिय निकुञ्ज।",
  },
  {
    name: "Tsum Valley",
    image: tsum,
    desc: "प्राचीन तिब्बती संस्कृति भएको लुकेको हिमाली उपत्यका।",
  },
  {
    name: "Nar Phu Valley",
    image: narphu,
    desc: "अनौठो संस्कृति र हिमाली गाउँहरूको साहसिक गन्तव्य।",
  },
  {
    name: "Mohare Danda",
    image: mohare,
    desc: "अन्नपूर्ण र धौलागिरि दृश्य देखिने उत्कृष्ट सूर्योदय स्थान।",
  },
  {
    name: "Limi Valley",
    image: limi,
    desc: "नेपालको सबैभन्दा दुर्गम तर सांस्कृतिक रूपमा धनी हिमाली क्षेत्र।",
  },
  {
    name: "Badimalika",
    image: badimalika,
    desc: "धार्मिक महत्व, हरिया मैदान र हिमाली दृश्यहरूको संगम।",
  },
  {
    name: "Panch Pokhari",
    image: panchpokhari,
    desc: "पाँच पवित्र तालहरूको समूह, छोटो ट्रेक र सुन्दर दृश्य।",
  },
  {
    name: "Sailung",
    image: sailung,
    desc: "‘एक सय पहाडको भूमि’ जहाँ बादलको समुद्र र सूर्योदय देखिन्छ।",
  },
];

const Hiddenplaces = () => {
  return (
    <div className="hidden-page">

      <div className="hero">
        <h1>Hidden Places of Nepal</h1>
        <p>Explore untouched beauty, lakes, valleys and mountains of Nepal</p>
      </div>

      {places.map((item, index) => (
        <div
          key={index}
          className={`place ${index % 2 === 0 ? "left" : "right"}`}
        >
          <div className="image">
            <img src={item.image} alt={item.name} />
          </div>

          <div className="text">
            <h2>{item.name}</h2>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Hiddenplaces;