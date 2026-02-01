import { useParams } from "react-router-dom";
import ValentineCard from "../components/ValentineCard";

export default function Invite() {
  const { token } = useParams();

  const data = JSON.parse(atob(token));

  return (
    <ValentineCard
      customText={`Hey ${data.partnerName}, will you be my Valentine? 💖`}
    />
  );
}
