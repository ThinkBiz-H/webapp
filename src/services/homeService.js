import api from "../api/api";

export const getHomeData = async () => {
  const { data } = await api.post(
    "tcapi/s_home_data.php",
    {
      uid: "70",
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};

// Android:
// GET get_service_by_name.php?sid=23

export const getServiceBySubCategory = async (sid) => {
  const { data } = await api.get(`pcapi/get_service_by_name.php?sid=${sid}`);

  return data;
};

// Android:
// GET get_service_detail.php?id=148

export const getServiceDetail = async (id) => {
  const { data } = await api.post(
    "get_service_detail.php",
    {
      id,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
