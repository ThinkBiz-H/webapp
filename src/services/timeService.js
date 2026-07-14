import api from "../api/api";

export const getTimeSlots = async (uid, cid) => {
  const { data } = await api.post(
    "tcapi/s_timeslot.php",
    {
      uid,
      cid,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
