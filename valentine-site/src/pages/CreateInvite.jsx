import { useState } from "react";

export default function CreateInvite() {
  const [gender, setGender] = useState("");

  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");

  const [yourEmail, setYourEmail] = useState("");
  const [partnerEmail, setPartnerEmail] = useState("");

  const namesReady = yourName && partnerName;
  const emailsReady = yourEmail && partnerEmail;

  const handleSend = async () => {
  try {
    const res = await fetch("/api/sendInvite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gender,
        yourName,
        partnerName,
        partnerEmail
      })
    });

    if (!res.ok) throw new Error("Failed");

    alert("Invite sent 💖");
  } catch (err) {
    alert("Failed to send invite 😢",err);
  }
};


  return (
    <div className="card">
      <h1 className="question">Create Valentine Invite 💌</h1>

      <div className="form">
        {/* STEP 1: GENDER */}
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        {/* STEP 2: NAMES */}
        {gender && (
          <>
            <input
              placeholder="Your Name"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
            />

            <input
              placeholder={gender === "male" ? "Her Name" : "His Name"}
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
            />
          </>
        )}

        {/* STEP 3: EMAILS */}
        {namesReady && (
          <>
            <input
              placeholder="Your Email"
              type="email"
              value={yourEmail}
              onChange={(e) => setYourEmail(e.target.value)}
            />

            <input
              placeholder={gender === "male" ? "Her Email" : "His Email"}
              type="email"
              value={partnerEmail}
              onChange={(e) => setPartnerEmail(e.target.value)}
            />
          </>
        )}

        {/* STEP 4: SEND */}
        {emailsReady && (
          <button className="yes-btn" onClick={handleSend}>
            Send Invite 💖
          </button>
        )}
      </div>
    </div>
  );
}
