import React, { useEffect, useState } from "react";

const notifications = [
  { name: "Benjamin Williams", country: "Canada" },
  { name: "Daniel Johnson", country: "United States" },
  { name: "Michael Smith", country: "United Kingdom" },
  { name: "Sophia Anderson", country: "Australia" },
  { name: "David Brown", country: "Germany" },
  { name: "Emma Wilson", country: "France" },
  { name: "James Taylor", country: "Nigeria" },
  { name: "Olivia Martin", country: "Canada" },
  { name: "Noah Thomas", country: "South Africa" },
  { name: "Isabella Moore", country: "United States" },
  { name: "Liam Thompson", country: "Ireland" },
  { name: "Ava Garcia", country: "Spain" },
  { name: "Ethan Martinez", country: "Mexico" },
  { name: "Mia Robinson", country: "New Zealand" },
  { name: "Lucas White", country: "Netherlands" },
  { name: "Charlotte Clark", country: "Sweden" },
  { name: "Mason Lewis", country: "Italy" },
  { name: "Amelia Walker", country: "Norway" },
  { name: "Logan Hall", country: "Brazil" },
  { name: "Harper Young", country: "Japan" },
];
function VoteNotification() {
  const [currentIndex, setCurrentIndex] = useState(0);

 useEffect(() => {
   const delay = (currentIndex + 1) % 6 === 0 ? 6000 : 3000;

   const timeout = setTimeout(() => {
     setCurrentIndex((prev) => (prev + 1) % notifications.length);
   }, delay);

   return () => clearTimeout(timeout);
 }, [currentIndex]);

  const notification = notifications[currentIndex];

  return (
    <div className="fixed bottom-5 left-5 z-[9999] w-[350px] max-w-[calc(100%-40px)]">
      <div
        key={currentIndex}
        className="flex items-center gap-3 rounded-xl bg-[#83bce0] p-3 text-white shadow-lg animate-[notificationFade_1s_ease-in-out_forwards]"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 font-bold text-[#31566d]">
          {notification.name.charAt(0)}
        </div>

        <p className="text-sm leading-relaxed">
          <strong>{notification.name}</strong> from {notification.country} just
          voted.
        </p>
      </div>
    </div>
  );
}

export default VoteNotification;
