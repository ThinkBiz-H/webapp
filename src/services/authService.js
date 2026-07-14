import api from "../api/api";

// ===========================
// SEND OTP
// ===========================
export const sendOtp = async (mobile) => {
  const { data } = await api.post(
    "pcapi/send_otp_user.php",
    {
      action: "send_otp",
      mobile,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};

// ===========================
// VERIFY OTP
// ===========================
export const verifyOtp = async (mobile, otp) => {
  const { data } = await api.post(
    "pcapi/send_otp_user.php",
    {
      action: "verify_otp",
      mobile,
      otp,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};

// ===========================
// MOBILE CHECK
// ===========================
export const checkMobile = async (mobile) => {
  const { data } = await api.post(
    "tcapi/s_mobile_check.php",
    {
      mobile,
      ccode: "+91",
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};

// ===========================
// REGISTER
// ===========================
export const registerUser = async ({
  name,
  email,
  mobile,
  password,
  refercode = "",
}) => {
  const { data } = await api.post(
    "tcapi/s_reg_user.php",
    {
      name,
      email,
      mobile,
      password,
      ccode: "+91",
      refercode,
      token: "",
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
// ===========================
// UPDATE PROFILE
// ===========================
export const updateProfile = async ({ uid, name, password }) => {
  const { data } = await api.post(
    "tcapi/s_profile.php",
    {
      uid,
      name,
      password,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
// ===========================
// ADDRESS LIST
// ===========================
export const getAddressList = async (uid) => {
  const { data } = await api.post(
    "tcapi/s_address_list.php",
    { uid },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};

// ===========================
// SAVE / UPDATE ADDRESS
// ===========================
export const saveAddress = async (payload) => {
  const { data } = await api.post("tcapi/s_address_user.php", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return data;
};
// ===========================
// PLACE ORDER
// ===========================
export const placeOrder = async (payload) => {
  const { data } = await api.post("tcapi/s_order_now.php", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return data;
};
// PAYMENT GATEWAY LIST
export const getPaymentGateway = async () => {
  const { data } = await api.post(
    "tcapi/s_paymentgateway.php",
    {},
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
export const addBooking = async (payload) => {
  const { data } = await api.post("pcapi/add_booking.php", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return data;
};
export const getBookings = async (userid) => {
  const { data } = await api.post(
    "pcapi/get_booking.php",
    { userid },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
export const getReferData = async (uid) => {
  const { data } = await api.post(
    "tcapi/getdata.php",
    { uid },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
export const getWallet = async (uid) => {
  const { data } = await api.post(
    "tcapi/s_wallet_report.php",
    { uid },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
// ===========================
// SEARCH SERVICES
// ===========================
export const searchServices = async (uid, keyword) => {
  const { data } = await api.post(
    "tcapi/s_child_search.php",
    {
      uid,
      keyword,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  return data;
};
