import { useState } from "react";
import Hearts from "./Hearts";
import DodgingButton from "./DodgingButton";
import "./ValentineCard.css";

export default function ValentineCard({customText}) {
  const [yes, setYes] = useState(false);
  const [hoverYes, setHoverYes] = useState(false);

  return (
    <>
      <Hearts paused={hoverYes} />

      <div className="card">
        {!yes ? (
          <>
            <h1 className="question">
  {customText || "Will you be my Valentine? 💖"}
</h1>


            <div className="buttons-box">
              <button
                className="yes-btn"
                onClick={() => setYes(true)}
                onMouseEnter={() => setHoverYes(true)}
                onMouseLeave={() => setHoverYes(false)}
              >
                Yes 💘
              </button>

              <DodgingButton />
            </div>
          </>
        ) : (
          <h1>Yayyy! 💕🥰</h1>
        )}
      </div>
    </>
  );
}
